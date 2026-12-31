# Restore the personal studio

The personal source branch is `nick/studio`. A Git commit records a version. To copy the history to another drive, run `git bundle create openprod-studio.bundle --all` from the repository and copy the bundle to that drive. Restore into a fresh directory with `git clone -b nick/studio /path/to/openprod-studio.bundle OpenProd`.

Use Node 24, run `npm ci`, then `npm run build`. Start the studio with `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. On this machine the user service openprod-studio.service runs that command. On a replacement machine install the saved service file in ~/.config/systemd/user, adjust WorkingDirectory, then run `systemctl --user daemon-reload` and `systemctl --user enable --now openprod-studio.service`. User lingering enables startup before login.

Open /studio-settings.html at the studio address in the browser profile you use to play. Download the settings file to save the metronome, count-in, MIDI mappings, shortcuts, layout, and other listed interface preferences. To restore, choose the file on that page and reload the studio. Grant browser hardware permissions on the destination machine.

Save each song as a portable .openprod file from the File menu. Keep copies of your song files, settings backup and Git bundle on a separate drive.
