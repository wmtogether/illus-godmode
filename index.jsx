// index.jsx
// Main menu loader for Illustrator scripts in the ./src directory

// Resolve the folder that contains this index script
var rootFolder = File($.fileName).parent;
var scriptsFolder = Folder(rootFolder.fsName + '/src');

// Collect all *.jsx files inside ./src
var scripts = scriptsFolder.exists
    ? scriptsFolder.getFiles(function (file) {
        return file instanceof File && /\.jsx$/i.test(file.name);
    })
    : [];

// Sort scripts alphabetically for a predictable menu order
scripts.sort(function (a, b) {
    var nameA = a.name.toLowerCase();
    var nameB = b.name.toLowerCase();
    return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
});

// Build the menu window
var dlg = new Window('dialog', 'WMWorkspace Scripts');
dlg.orientation = 'column';
dlg.alignChildren = ['fill', 'top'];
dlg.margins = 20;
dlg.spacing = 10;

if (scripts.length === 0) {
    dlg.add('statictext', undefined, 'No scripts found in the src folder.');
} else {
    dlg.add('statictext', undefined, 'Choose a script to run:');

    for (var i = 0; i < scripts.length; i++) {
        var scriptFile = scripts[i];
        var label = scriptFile.name.replace(/\.jsx$/i, '');
        var button = dlg.add('button', undefined, label);

        // Wrap the onClick handler to capture the current file reference
        button.onClick = (function (file) {
            return function () {
                dlg.close();

                try {
                    $.evalFile(file);
                } catch (err) {
                    alert('Failed to run "' + file.name + '".\n\n' + err);
                }
            };
        })(scriptFile);

        if (i === 0) {
            dlg.defaultElement = button;
        }
    }
}

// Add a close button as a fallback / cancel option
var footer = dlg.add('group');
footer.alignment = ['fill', 'top'];
footer.add('button', undefined, 'Close', { name: 'cancel' });

dlg.show();
