# Arrangement and automation

The arrangement is the timeline view of your song. Clips from the session are placed on lanes, one lane per track.

![Arrangement with automation lanes](media/arrange.png)

## Place and edit clips

| Action | How |
| --- | --- |
| New clip, or place the selected one | Double-click an empty spot on a lane |
| Move, also to another track | Drag a block |
| Trim or repeat | Drag its left or right edge. Clips loop to fill the block |
| Select several | Shift-click, or drag a box over an empty area |
| Split | Ctrl+E at the playhead, or right-click a block and split there |
| Duplicate | Ctrl+D repeats the selection after itself |
| Copy and paste | Ctrl+C, then Ctrl+V at the playhead |
| Fade audio | Drag the dots at the top corners of a block |
| Delete | Delete, or Alt-click a block |
| Zoom | Ctrl + scroll. **Fit** shows the whole song |
| Lay out every scene | **Capture scenes** places each scene for 8 bars, in order |

**Snap** sets the grid for moves and trims. Hold Shift while you drag to move freely. A block that lands on another one replaces what is under it.

## Play the timeline

Press play in this view. If the clip grid was playing, a button offers to switch over. Click the ruler to move the playhead, drag across it to set a loop, and double-click it to add a marker with a name. Right-click a marker to rename or remove it.

Drag a track's header to change the order. Right-click it to duplicate, delete or recolor the track.

## Tempo changes

1. Click **Tempo** above the timeline. A tempo row opens at the top.
2. Click in the row to change the tempo from there on. Higher is faster. Drag a point to move it.
3. Right-click a point to type an exact tempo, or choose **Glide to the next point** for a steady change.

You can also right-click the ruler and choose **Tempo from bar...**. Audio clips that follow the tempo stretch along with every change and keep their pitch. **Clear** goes back to one tempo.

## Time signatures

Click the signature at the top (4/4) to change it for the whole song. To change it partway, right-click a bar on the ruler and choose **Time signature from bar...**. The grid, the metronome, the count-in and the bar numbers follow. **Another...** takes any signature such as 11/8.

The clip grid always uses the first signature. MIDI and DAWproject files keep tempo changes and signatures.

![Tempo changes and time signatures](media/tempo.png)

## Automation

Automation changes a setting over time: open a filter over 16 bars, fade a pad in, throw a vocal into the reverb on the last beat.

1. Press **A** on a track's header, or Shift+A. An automation lane opens under it.
2. Pick what to automate from the menu on the left.
3. Click in the lane to add a point. Higher is more. Drag points to move them. They follow **Snap**. Hold Shift to place them freely.
4. Alt-click or right-click a point to delete it. **Clear** removes the whole lane.

Values are drawn as straight lines between points. Before the first point and after the last one, the nearest point holds.

| Target | Range | Notes |
| --- | --- | --- |
| Volume | -60 to +6 dB | Relative to the track fader, so 0 dB means "as mixed" |
| Filter | -1 to 1 | A DJ style filter on the track: below 0 a low-pass closes, above 0 a high-pass opens, 0 is off |
| Synth cutoff | 40 Hz to 18 kHz | Applied to each new note, ideal for acid lines and builds |
| Synth resonance | 0.1 to 24 | Applied to each new note |
| Pan | -1 (left) to 1 (right) | |
| Reverb send | 0 to 1 | Send A |
| Delay send | 0 to 1 | Send B |
| Effects | The range of the knob | Most settings of the effects on the track, such as the mix of a reverb or the frequency of a filter |

A lane header with automation shows a small accent line on its **A** button.

Automation plays when the arrangement plays and in every export (mixdown, stems, mastering). In session mode it is ignored, so you can jam without it.

### Example: a classic techno build

- **Kick** filter: 0 until the build, then jump to -0.6 and rise back to 0 over 4 bars.
- **Acid** cutoff: from 200 Hz up to 900 Hz across the build, then reset at the drop.
- **Noise** track volume: from -30 dB up to 0 dB, then -60 dB on the last beat before the drop.

The Night Drive example song does exactly this. Open it from the folder menu and press **A** on its lanes to see.

## Fix a synth performance

Select a synth row and press **D** at the start and end of a fix during timeline playback. Click a section to select it, or Ctrl-click (Command-click on Mac) to add or remove it. Drag the round endpoints to refine timing. Hold Shift to drag in fine increments.

Press **R** to start with your count-in. By default the first marked section records once, with two beats of musical lead-in where available and two beats after the fix. Right-click the section or either endpoint to change the playback range.

- **Stop after this fix** plays one pass.
- **Loop this fix** immediately starts recording the clicked fix with the saved count-in and repeats it until you stop. Choosing it on another fix switches the recording there. Each pass with MIDI notes adds a separate take.
- **Till end of song** repeats from the flag on the top ruler through the song end. Only selected, unlocked sections accept notes. Drag the flag left to hear more of the song before the fixes.

Right-click a section and choose a take to audition it with playback. **Use this fix** locks that take and removes the section from recording. Empty passes preserve the selected take. **Original** restores the original performance for that section. The fix row holds the replacement clips while the original clips remain editable.

Click a track name and press **Delete** to remove the row. Click a clip block and press **Delete** to remove that block. **Ctrl+Z** restores the last deletion.

In the small arrow menu beside the metronome, set **Song lead-in (beats)** to the amount of music you want before a fix. Zero starts at the fix. Playback starts at the beginning of the song if fewer beats are available. Changing this number resets the selected track’s loop-start flag to the calculated position. **Count-in** sets the number of metronome clicks before playback begins when recording.

Hold **D** and drag left or right across a synth lane to mark a complete fix in one gesture, even with playback stopped. During playback, tapping **D** twice still marks the start and end. Scroll the wheel anywhere on the timeline, including the empty grid or ruler, to zoom around the pointer. The sound browser starts hidden; use **Sounds** in the navigation or press **B** to toggle it.

During playback, drag the moving vertical playhead line left or right. Playback follows the drag and continues from the new position when you release.

Left-drag the empty timeline grid to pan horizontally. Shift-drag empty track space to select blocks. Panning during playback turns Follow off so the view stays where you leave it. With one open fix marker, drag the vertical playhead across the section and release to finish the fix in either direction.

Click the body of a fix box on either its original row or its fix row. Delete or Backspace removes that section and its takes; Ctrl+Z restores them. Drag the body to move both boundaries and the chosen take together. Drag an endpoint to resize.

The playhead has a drag handle on the numbered ruler, above the automation lanes. Drag it while stopped or playing. Track automation and effect settings are saved with the song. Click A to hide the automation lane after editing.
