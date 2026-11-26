# AgentMem website revision — November 26, 2026

Open release: https://github.com/utomm/AgentMem-Action-Model and https://huggingface.co/collections/you2who/agentmem-models-and-annotations-6b07deecb14d1c8e0abb5070 . The collection includes benchmark-specific VLM/VLA checkpoints and annotation datasets, not a redistributed copy of all original benchmark data.

Locally hosted platform marks: GitHub https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png and Hugging Face https://huggingface.co/front/assets/huggingface_logo-noborder.svg . Marks identify link destinations and retain their original appearance.

The current homepage follows the author-provided `2AM-Overleaf` manuscript, now titled AgentMem. `assets/current/AgentMem.pdf` is the supplied local manuscript, not a claim that arXiv has already updated. The original arXiv v1 and original 2AM page remain explicitly labeled under `/workshop/`.

## Current assets

- Pipeline: `figures/pipeline_submission.pdf` in the supplied manuscript, rendered to PNG.
- Results: `figures/results_segmented_agentmem_350ppi.pdf`, rendered to PNG.
- Narrated overview: first 3365 frames (112.166667 s at 30 fps) of `main_video_720p_v7_female.mp4`. H.264 + AAC, original speech and burned-in subtitles preserved. No newly generated speech.
- Five demo MP4s: copied unchanged from `main_video_v7/details/`. Silent, pre-rendered at 2× playback speed. Posters extracted at 3 s.
- Overview and detailed real-robot sequences can show different trials, as the source manifest specifies.

Results: sections/4_experiments.tex, tables/ablation.tex and figures/real_robot_tasks.tex. Six-task ablation means are separate from full-suite scores. RMBench common-nine comparison and LIBERO-Mem completion are explicitly labeled. The website does not claim universal state of the art, zero-shot Pattern Lock sequences, or a single checkpoint across benchmarks.

Only public-facing manuscript, figures, videos and website code are committed. No working logs, audio-service request records, credentials, or source implementation documents are included.
