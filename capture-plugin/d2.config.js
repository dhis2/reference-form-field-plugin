const config = {
    name: 'capture-plugin',
    title: 'Capture Plugin',
    description: 'A simple plugin to support ID generation',
    type: 'app',

    entryPoints: {
        plugin: './src/Plugin.tsx'
    },
    // Convention for Capture plugins (the Capture app itself does not read it)
    pluginType: "CAPTURE_FORM_FIELD",
}

module.exports = config
