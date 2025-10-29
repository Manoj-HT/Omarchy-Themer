// --- imports ---
import { themeList as list } from './theme-list.js'

// --- version selection ---
imports.gi.versions.Gtk = "4.0";
imports.gi.versions.Gio = "2.0";
imports.gi.versions.GLib = "2.0";

// --- get modules ---
const { Gtk, Gio, GLib } = imports.gi;

// --- create app ---
const app = new Gtk.Application({ application_id: "org.magi.theme-selector" });

// --- app main function ---
app.connect("activate", (app) => {
    // create application window
    const win = new Gtk.ApplicationWindow({
        application: app,
        title: "Theme selector",
    });
    win.set_default_size(800, 600);

    // create root layout
    const rootLayout = new Gtk.Box({
        orientation: Gtk.Orientation.VERTICAL,
        spacing: 0,
        margin_top: 10,
        margin_bottom: 0,
        margin_start: 10,
        margin_end: 10,
    });
    win.set_child(rootLayout);

    // heading box
    const headingBox = new Gtk.Box({
        orientation: Gtk.Orientation.VERTICAL,
        spacing: 10,
        margin_top: 20,
        margin_bottom: 20,
        margin_start: 20,
        margin_end: 20,
    });

    rootLayout.append(headingBox)

    //heading
    const heading = new Gtk.Label({
        label: "Theme selector",
        xalign: 0,
    });
    heading.get_style_context().add_class("title-1");
    headingBox.append(heading);

    // scroll layout
    const scrolled = new Gtk.ScrolledWindow({
        vexpand: true,
        hexpand: true,
        margin_top: 10,
        margin_bottom: 10,
        margin_start: 10,
        margin_end: 10,
    });
    rootLayout.append(scrolled)

    // theme layout
    const themeContainer = new Gtk.FlowBox({
        orientation: Gtk.Orientation.HORIZONTAL,
        row_spacing: 10,
        column_spacing: 10,
        homogeneous: true,
        selection_mode: Gtk.SelectionMode.NONE,
    });
    themeContainer.set_hexpand(false);
    themeContainer.set_vexpand(false);
    themeContainer.set_halign(Gtk.Align.START);
    themeContainer.set_valign(Gtk.Align.START);
    scrolled.set_child(themeContainer);

    // button helper
    const createButton = (themeDesc) => {
        const { title, directory } = themeDesc;

        // image
        const image = Gtk.Image.new_from_file(`${directory}/thumbnail.png`);
        image.set_pixel_size(160);

        // stack image + label vertically
        const contentBox = new Gtk.Box({
            orientation: Gtk.Orientation.VERTICAL,
            spacing: 5,
            halign: Gtk.Align.CENTER,
            valign: Gtk.Align.CENTER,
        });
        contentBox.append(image);
        

        // button that holds content
        const button = new Gtk.Button({ label: title });
        const square = 200;
        contentBox.set_size_request(square, square);
        contentBox.set_halign(Gtk.Align.START);
        contentBox.set_valign(Gtk.Align.START);
        contentBox.hexpand = false;
        contentBox.vexpand = false;
        contentBox.append(button);

        // button action
        button.connect("clicked", () => {
            try {
                // ────────────────────────────────
                // 1️⃣ Define directories
                // ────────────────────────────────
                const currentDir = GLib.get_current_dir();
                const themeDir = GLib.build_filenamev([currentDir, themeDesc.directory]);
                const targetDir = GLib.build_filenamev([currentDir, "theme-files"]);

                // ────────────────────────────────
                // 2️⃣ Kill existing mpvpaper
                // ────────────────────────────────
                const killCmd = ["bash", "-c", "pkill -f mpvpaper >/dev/null 2>&1 || true"];
                const killProc = new Gio.Subprocess({ argv: killCmd, flags: Gio.SubprocessFlags.NONE, });
                killProc.init(null);

                // ────────────────────────────────
                // 3️⃣ Start new mpvpaper (non-default themes)
                // ────────────────────────────────
                if (directory !== "./default/") {
                    print(themeDir.replace("./", ""))
                    const wallpaperPath = `${themeDir.replace("./", "")}/wallpaper.mp4`;
                    const startCmd = ["bash", "-c", `setsid mpvpaper -o "no-audio loop" "*" "${wallpaperPath}" >/dev/null 2>&1 &`];
                    const startProc = new Gio.Subprocess({ argv: startCmd, flags: Gio.SubprocessFlags.NONE, });
                    startProc.init(null);
                }

                // ────────────────────────────────
                // 4️⃣ Helper: recursive delete
                // ────────────────────────────────
                function deleteRecursive(file) {
                    try {
                        if (!file.query_exists(null)) return;
                        const info = file.query_info("standard::type", Gio.FileQueryInfoFlags.NONE, null);
                        if (info.get_file_type() === Gio.FileType.DIRECTORY) {
                            const enumerator = file.enumerate_children("standard::name,standard::type", Gio.FileQueryInfoFlags.NONE, null);
                            let childInfo;
                            while ((childInfo = enumerator.next_file(null)) !== null) {
                                const child = file.get_child(childInfo.get_name());
                                deleteRecursive(child);
                            }
                            enumerator.close(null);
                        }
                        file.delete(null);
                    } catch (e) {
                        printerr(`⚠️ Failed to delete ${file.get_path()}: ${e.message}`);
                    }
                }

                // ────────────────────────────────
                // 5️⃣ Helper: recursive copy
                // ────────────────────────────────
                function copyRecursive(src, dst) {
                    if (!src.query_exists(null)) return;
                    const info = src.query_info("standard::type", Gio.FileQueryInfoFlags.NONE, null);
                    const fileType = info.get_file_type();

                    if (fileType === Gio.FileType.DIRECTORY) {
                        if (!dst.query_exists(null)) dst.make_directory_with_parents(null);
                        const enumerator = src.enumerate_children("standard::name,standard::type", Gio.FileQueryInfoFlags.NONE, null);
                        let childInfo;
                        while ((childInfo = enumerator.next_file(null)) !== null) {
                            const name = childInfo.get_name();
                            const childSrc = src.get_child(name);
                            const childDst = dst.get_child(name);

                            if (childDst.query_exists(null)) deleteRecursive(childDst);
                            copyRecursive(childSrc, childDst);
                        }
                        enumerator.close(null);
                    } else {
                        src.copy(dst, Gio.FileCopyFlags.OVERWRITE, null, null);
                    }
                }

                // ────────────────────────────────
                // 6️⃣ Copy all theme files → theme-files/
                // ────────────────────────────────
                const src = Gio.File.new_for_path(themeDir);
                const dst = Gio.File.new_for_path(targetDir);

                if (!dst.query_exists(null)) {
                    dst.make_directory_with_parents(null);
                }

                copyRecursive(src, dst);

                // ────────────────────────────────
                // 7️⃣ Log success (optional)
                // ────────────────────────────────
                print(`✅ Theme "${themeDesc.title}" applied successfully.`);

            } catch (e) {
                printerr(`❌ Error setting theme: ${e.message}`);
            }
        });

        return contentBox;
    };


    // get theme list
    const themeList = list({
        pwd: GLib.get_current_dir()
    })

    // create buttons
    for (const theme of themeList) {
        const button = createButton(theme)
        themeContainer.append(button)
        button.set_hexpand(false);
        button.set_vexpand(false);
    }

    // show app
    win.present()
})

// --- start app ---
app.run([]);

// --- delete file helper ---
function deleteRecursive(file) {
    try {
        if (!file.query_exists(null)) return;

        const info = file.query_info("standard::type", Gio.FileQueryInfoFlags.NONE, null);
        if (info.get_file_type() === Gio.FileType.DIRECTORY) {
            const enumerator = file.enumerate_children("standard::name,standard::type", Gio.FileQueryInfoFlags.NONE, null);
            let childInfo;
            while ((childInfo = enumerator.next_file(null)) !== null) {
                const child = file.get_child(childInfo.get_name());
                deleteRecursive(child);  // recurse into children
            }
            enumerator.close(null);
        }
        file.delete(null); // delete file or now-empty folder
    } catch (e) {
        printerr(`⚠️ Failed to delete ${file.get_path()}: ${e.message}`);
    }
}
