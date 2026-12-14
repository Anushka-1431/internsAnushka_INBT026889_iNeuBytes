# AeroGuard – AI-Powered Aviation Safety Incident Classification System

An AI-powered aviation safety incident classification system that analyzes aviation safety narratives and predicts the most likely primary problem category using Machine Learning and Natural Language Processing.

**Project:** iNeuBytes Internship – Major Project  
**Version:** 1.0  
**Status:** Research Prototype

## Overview

AeroGuard is designed to classify aviation safety incident narratives into 18 primary problem categories. It uses the ASRS aviation safety reports dataset and a TF-IDF-based Logistic Regression model to identify patterns in incident descriptions.

The project combines machine learning, a FastAPI backend, and a React frontend to provide an interactive incident classification experience.

## Key Features

- Classification of aviation safety narratives into 18 categories.
- Natural Language Processing using TF-IDF.
- Logistic Regression classification model.
- FastAPI backend for model predictions.
- React and Vite frontend.
- Input validation and error handling.
- Interactive classification results.
- Held-out test evaluation.

## System Architecture

```text
User
  |
  v
React + Vite Frontend
  |
  v
FastAPI Backend
  |
  v
TF-IDF Vectorizer
  |
  v
Logistic Regression Model
  |
  v
Predicted Primary Problem Category
```

## Dataset

**Dataset:** ASRS Aviation Reports  
**Source:** Hugging Face – elihoole/asrs-aviation-reports  
**Target column:** Assessments.1_Primary Problem  
**Input column:** Report 1_Narrative

The dataset contains aviation safety narratives and corresponding primary problem labels.

## Machine Learning Methodology

1. Dataset loading and exploration.
2. Data cleaning and preprocessing.
3. Duplicate and data leakage checks across dataset splits.
4. Target label encoding.
5. TF-IDF feature extraction using unigrams and bigrams.
6. Baseline model development.
7. Hyperparameter tuning and model comparison.
8. Final model selection using validation Macro F1.
9. Evaluation on the held-out test dataset.
10. Saving the trained model and preprocessing artifacts.

### Final Model

- **Feature extraction:** TF-IDF
- **Classifier:** Logistic Regression
- **Task:** Multiclass classification
- **Number of classes:** 18

### Evaluation

The project evaluates model performance using:

- Accuracy
- Macro Precision
- Macro Recall
- Macro F1-score
- Weighted F1-score
- Classification report
- Confusion matrix

**Held-out test Macro F1:** 0.3811

## Classification Categories

1. ATC Equipment / Nav Facility / Buildings
2. Aircraft
3. Airport
4. Airspace Structure
5. Ambiguous
6. Chart Or Publication
7. Company Policy
8. Environment - Non Weather Related
9. Equipment / Tooling
10. Human Factors
11. Incorrect / Not Installed / Unavailable Part
12. Logbook Entry
13. MEL
14. Manuals
15. Procedure
16. Software and Automation
17. Staffing
18. Weather

## Technology Stack

| Component | Technologies |
|---|---|
| Programming | Python |
| Machine Learning | Scikit-learn |
| NLP | TF-IDF |
| Backend | FastAPI |
| Frontend | React, Vite |
| Model Storage | Joblib |
| Development | Jupyter Notebook, Kaggle |
| Version Control | Git, GitHub |

## Project Structure

```text
Major-Project-AeroGuard/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── AeroGuard_final_model.joblib
│   ├── AeroGuard_metadata.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
├── notebooks/
│   └── AeroGuard_Model_Development.ipynb
│
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health |
| POST | `/predict` | Classify an aviation incident narrative |

### Prediction Request

```json
{
  "narrative": "During the final approach, the aircraft experienced a sudden loss of communication with ATC."
}
```

### Example Response

```json
{
  "predicted_category": "Aircraft",
  "model": "Logistic Regression"
}
```

## Running the Project Locally

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend API: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Applications

- Aviation safety report analysis.
- Incident categorization.
- Aviation safety research.
- Supporting safety trend analysis.

## Limitations

AeroGuard is an academic research prototype. Its predictions are based on learned patterns in historical reports and should not be treated as verified safety assessments or used for operational flight decisions.

## Project Information

**Developed as part of:** iNeuBytes 45-Day Internship  
**Project:** AeroGuard – Major Project  
**Repository:** `internsAnushka_INBT026889_iNeuBytes`

