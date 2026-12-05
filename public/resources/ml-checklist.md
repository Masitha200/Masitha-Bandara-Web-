# Machine Learning Project Checklist

Use this before you tune a single hyperparameter. Most failed models are data or
evaluation problems, not algorithm problems.

---

## 1. Define the decision

- [ ] What action does this prediction change?
- [ ] Who acts on the output, and how often?
- [ ] What is the cost of a false positive?
- [ ] What is the cost of a false negative?
- [ ] What would a human doing this today achieve?

If there is no decision, there is no project.

## 2. Define the label

- [ ] Write the exact label definition in one sentence.
- [ ] When does the label become known? (today, next week, next quarter?)
- [ ] Will every row near the prediction date have a reliable label?
- [ ] Is the label a proxy for something else? What does it miss?

Noisy, delayed or undefined labels cap your ceiling.

## 3. Audit the data

- [ ] Shape, dtypes and null counts inspected.
- [ ] Target distribution checked (class imbalance? long tail?).
- [ ] Duplicate rows checked, especially near-duplicates.
- [ ] Leaky columns identified: IDs, timestamps, post-outcome fields.
- [ ] Missingness analysed — is it random, or is it a signal?
- [ ] Train / validation / test split chosen before any preprocessing.

## 4. Build a boring baseline

- [ ] Majority class or mean prediction baseline measured.
- [ ] A simple model (logistic / linear regression) trained first.
- [ ] Every transformation fitted inside a pipeline, on train only.
- [ ] Cross-validation used for small datasets; time-based splits for time data.

## 5. Choose the metric from the cost

| Situation | Start with |
| --- | --- |
| Missing a positive is expensive | Recall |
| False alarms are expensive | Precision |
| Need one balanced number | F1 (and report precision/recall) |
| Ranking is the product | ROC-AUC / precision@k |
| Regression with outliers | MAE |
| Regression with large errors punished | RMSE |

- [ ] Baseline and model compared on the same metric.
- [ ] Confusion matrix inspected, not just the score.
- [ ] Performance checked per important subgroup.

## 6. Before deployment

- [ ] Input schema validated at the API boundary.
- [ ] Model version and training data version recorded.
- [ ] Prediction logged with inputs for later debugging.
- [ ] Fallback behaviour defined for invalid or missing input.
- [ ] Monitoring plan: input drift, output drift, latency, error rate.
- [ ] Rollback path known before launch.

## 7. The honest questions

- [ ] Would a simpler rule-based system do 90% as well?
- [ ] Can I explain the top three drivers of a prediction?
- [ ] What happens when the world changes and the model does not?
- [ ] Who is accountable when it is wrong?
