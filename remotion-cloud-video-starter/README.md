# Cloud Video Renderer (Remotion + GitHub Actions)

## How to Render Your Video in the Cloud
1. Extract this ZIP file on your computer.
2. Create a new repository on GitHub (e.g., `my-cloud-video`).
3. Upload all extracted files and folders (make sure `.github/workflows/render.yml` is included!) to your repository.
4. Go to the **Actions** tab in your GitHub repository.
5. Click **Render Video in Cloud** on the left, then click **Run workflow**.
6. Wait ~1-2 minutes for the green checkmark. Click on the completed run and download **`rendered-video`** under the **Artifacts** section at the bottom.

## Customizing Your Scenes
- Edit `src/Video.tsx` to change text, colors, animations, or add more `<Sequence>` blocks.
- Edit `src/Root.tsx` to change resolution (`1080x1920` for Shorts/Reels, `1920x1080` for YouTube) or total `durationInFrames` (`fps * seconds`).
