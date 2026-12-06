# Character profiles

The character component separates a character's appearance from the scene's timing and camera.

## Use in a scene

```tsx
import {Character} from '../lib/cast/Character';

<Character profile="default" x={520} y={1280} size={250} expr="happy" />
<Character profile="blue" x={260} y={1280} size={220} face={-1} />
```

## Change the paper puppet

Edit `library/papercut/kit/cast/character-profiles.ts`. Each profile can set its name, body colour, shade, accessory, accessory colours, label colour and default expression. Keep the profile id stable in scene files; change only its design values to restyle the character across every scene that uses it.

## Replace it with your own character art

1. Export the character as a transparent PNG, preferably full-body with empty space around the silhouette.
2. Put it in the episode project at `public/characters/mascot.png`.
3. Set `imageSrc: 'characters/mascot.png'` on the `customImage` profile.
4. Use `<Character profile="customImage" x={520} y={1280} size={260} />`.

The image renderer supports position, size, and left/right facing. It does not yet rig separate arms, facial expressions or lip-sync. Those need a layered character rig and will be added separately; the profile interface is designed to allow that renderer without changing scene timing or camera code.

After changing library files, run the catalog generator and sync the kit into a project with `library/papercut/sync_kit.sh <project-dir>`.
