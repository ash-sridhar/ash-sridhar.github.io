#!/bin/sh
# 1. Replace Ashwath_Sridhar_Resume.pdf (keep the name).  2. Run: sh update-resume.sh  (needs poppler's pdftoppm)
pdftoppm -png -r 190 -gray -singlefile Ashwath_Sridhar_Resume.pdf resume-preview
