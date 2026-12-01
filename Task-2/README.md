# Domain-Specific Text Classification Using Machine Learning and Deep Learning

## Project Overview
This project focuses on classifying consumer financial complaints into predefined categories using Natural Language Processing (NLP), Machine Learning, and Deep Learning techniques.

The Consumer Financial Protection Bureau (CFPB) Consumer Complaint Database was used to develop and evaluate different text classification models.

## Objectives
- Perform text cleaning and preprocessing.
- Convert complaint narratives into numerical representations using TF-IDF.
- Build Logistic Regression and Linear SVM classifiers.
- Compare unigram and unigram-bigram feature representations.
- Develop LSTM and Bidirectional LSTM neural networks.
- Evaluate models using accuracy, precision, recall, and F1-score.
- Analyse classification errors and model performance.

## Dataset
**Source:** CFPB Consumer Complaint Database

The project uses consumer complaint narratives and their corresponding product issue labels.

- Original dataset records: 672,036
- Usable complaint narratives: 10,002
- Records after duplicate removal: 9,364
- Final records after class filtering: 8,029
- Final number of complaint categories: 29

Only categories containing at least 100 examples were retained.

## Methodology

### 1. Data Preprocessing
- Removed missing and duplicate complaint narratives.
- Removed conflicting duplicate text records.
- Converted text to lowercase.
- Removed URLs, HTML tags, email addresses, and special characters.
- Split data into training, validation, and testing sets.

### 2. Traditional Machine Learning
- TF-IDF with Unigram features.
- TF-IDF with Unigram and Bigram features.
- Logistic Regression.
- Linear Support Vector Machine (SVM).

### 3. Deep Learning
- Text tokenization and sequence padding.
- Embedding layer.
- LSTM architecture.
- Bidirectional LSTM architecture.
- Dropout regularization and early stopping.

### 4. Model Evaluation
Models were evaluated using:
- Accuracy
- Macro Precision
- Macro Recall
- Macro F1-score
- Weighted F1-score
- Training time
- Confusion matrix
- Misclassification analysis

## Dataset Split

| Split | Samples |
|---|---:|
| Training | 5,620 |
| Validation | 1,204 |
| Testing | 1,205 |

## Best Model Results

**Best overall model: Linear SVM with Unigram + Bigram TF-IDF**

| Metric | Test Score |
|---|---:|
| Accuracy | 56.76% |
| Macro Precision | 51.92% |
| Macro Recall | 52.62% |
| Macro F1-score | 51.72% |
| Weighted F1-score | 56.35% |
| Training Time | 2.39 seconds |

The Linear SVM with Unigram + Bigram TF-IDF achieved the best overall test performance among the six evaluated models.

## Project Structure

```text
iNeuBytes-Task-2/
│
├── Task2_Text_Classification.ipynb
│
├── results/
│   ├── task2_final_model_comparison.csv
│   ├── task2_final_test_results.csv
│   ├── task2_best_model_confusion_matrix.png
│   ├── task2_best_model_classification_report.csv
│   ├── task2_lstm_learning_curves.png
│   └── task2_bilstm_learning_curves.png
│
├── README.md
└── requirements.txt
```

## Results and Observations
- Linear SVM with Unigram + Bigram TF-IDF achieved the highest test accuracy.
- Bidirectional LSTM performed better than the standard LSTM.
- Traditional TF-IDF-based models outperformed the neural networks in this experiment.
- The confusion matrix revealed classification errors between semantically similar complaint categories.
- Learning curves indicated overfitting in both neural network models.

## How to Run
1. Download or clone this repository.
2. Open the notebook using Jupyter Notebook or Kaggle.
3. Download the CFPB Consumer Complaint Database from its official source.
4. Update the dataset path in the notebook to match your environment.
5. Install the required Python libraries.
6. Execute the notebook cells in order.

## Tools and Technologies
- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- TensorFlow / Keras
- Kaggle Notebook

## Acknowledgement
This project was completed as part of the iNeuBytes internship program.

## Author
Raskonda Anushka
