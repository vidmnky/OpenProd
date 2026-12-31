# Plugins

OpenProd runs plugins made for browsers, in the open format **Web Audio Modules 2** (WAM). There are effects and instruments.

VST, AU, AAX and CLAP plugins are programs for your operating system. No browser can load them. To use one on a part, export stems and add the plugin in a desktop DAW, or export a DAWproject file. See [Export and formats](export.md).

## Add a plugin

1. Select a track.
2. Open its device panel and choose **Plugin...**, or search for **Add a plugin** (Ctrl+K).
3. Pick one from the list, or paste the address of its `index.js`.
4. Confirm that you trust the site it comes from.

An effect goes to the end of the chain of the track. An instrument opens on a new track. The plugin's own controls show in the device panel. Its settings are saved in the song and used in every export.

## Trust

A plugin is a program from another website. It can read and change everything OpenProd keeps in your browser. OpenProd asks once for each site and loads nothing before you say yes. A song you open cannot load a plugin on its own. **Sites you trust** at the bottom of the plugin window takes the permission back.

## Good to know

- A plugin needs an internet connection the first time. Browsers may keep it for later.
- The knobs of a plugin cannot be automated yet.
- Some plugins act on notes a few milliseconds late in an export, because they do part of their work outside the audio thread.

## Vocal effects in your local studio

Right-click empty timeline space and choose **Import audio here…**. Right-click the imported waveform for **Vocal tuning…**, **Lead vocal cleanup**, or **Add vocal plugin…**. Tuning edits this clip. The cleanup chain and plugins process every clip on its track.

To invent a sound with existing effects, start with Lead vocal cleanup and adjust the gate, equalizer and compressor in the device panel. To write a new processor, create a WAM 2 effect, serve its index.js and supporting files, and add its address as an Effect. For local development, files in public/plugins/my-vocal-effect/ are served at http://127.0.0.1:5173/plugins/my-vocal-effect/index.js. The host calls the default export’s createInstance(group, context, state), connects the returned audioNode, and uses getState and setState on that node to store its settings.
