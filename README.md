# Replacement photos for the course covers and community pages

274 subjects: 271 courses whose covers became plain title cards, plus the People photo on the African American, Mexican and Latino community pages. Each subject's description is in prompts.json, written to the owner's rules: the photo shows the group and topic it stands for, no repeats, no pattern of Black people in wheelchairs, and disability shown in many forms, not only wheelchairs.

Run on a computer where gcloud is signed in:

    python generate_photos.py

It makes 2 pictures per subject with Gemini on Vertex AI (your Google Cloud credits), shows the cost before it spends, and pushes the pictures back to this branch for review. Nothing here is used by either application until a reviewed set is put into a draft pull request.
