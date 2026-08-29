import os
import zipfile

PROJECT_DIR = r"c:\Users\91934\OneDrive\Desktop\Github Projects\E-commerce website"
OUTPUT_ZIP = r"c:\Users\91934\OneDrive\Desktop\Github Projects\P1_trainplex_ready.zip"

print(f"Creating TrainPlex compliant ZIP: {OUTPUT_ZIP}...")

with zipfile.ZipFile(OUTPUT_ZIP, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(PROJECT_DIR):
        for file in files:
            if file.endswith('.zip'):
                continue
            full_path = os.path.join(root, file)
            rel_path = os.path.relpath(full_path, PROJECT_DIR)
            zipf.write(full_path, rel_path)

file_size_mb = os.path.getsize(OUTPUT_ZIP) / (1024 * 1024)
print(f"ZIP Created Successfully! File Size: {file_size_mb:.2f} MB")
print(f"Zip Location: {OUTPUT_ZIP}")
