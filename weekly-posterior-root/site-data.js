window.SITE_CONTENT = {
  "group": {
    "organizer": "Jongwoo Choi",
    "website": "https://jwchoi-lab.github.io/",
    "email": "jchoi@hsph.harvard.edu",
    "duration": "75 min",
    "format": "In person & online",
    "timeZone": "America/New_York",
    "schedule": "Choose a Monday on the schedule to present a paper.",
    "repo": "",
    "branch": "main",
    "intro": "We’re a Bayesian statistics reading group. Each week we discuss one paper and share what stood out to us.",
    "about": "The Weekly Posterior is a Bayesian statistics reading group. We meet on Mondays to discuss one paper.",
    "venue": "Harvard University",
    "giscusRepo": "",
    "giscusRepoId": "",
    "giscusCategory": "",
    "giscusCategoryId": "",
    "welcome": "We especially welcome PhD students and postdocs with some familiarity with Bayesian statistics and probability theory."
  },
  "people": [
    {
      "id": "christian-covington",
      "name": "Christian T. Covington",
      "role": "Co-organizer",
      "website": "https://ctcovington.github.io/"
    }
  ],
  "papers": [
    {
      "id": "autoelicit",
      "title": "AutoElicit: Using Large Language Models for Expert Prior Elicitation in Predictive Modelling",
      "authors": "Capstick, Krishnan & Barnaghi",
      "journal": "ICML",
      "year": 2025,
      "url": "https://proceedings.mlr.press/v267/capstick25a.html",
      "hint": "In Section 2.2, take two prompts that suggest different normal priors for the same regression coefficient. Give each prior equal weight and update with one observation. Do the two components still have equal weight in the posterior?",
      "topic": "Bayesian Statistics & AI"
    },
    {
      "id": "multiverse",
      "title": "Multiverse analysis, Bayesian decision theory and agentic AI: drawing connections",
      "authors": "Parmigiani & Zito",
      "journal": "Preprint",
      "year": 2026,
      "url": "https://alessandrozito.github.io/web/files/ParmigianiZito_DecisionTheory_agenticAI.pdf",
      "hint": "Start with Section 4.4 and equation (9). Hold the posterior fixed and derive the optimal action when underestimation costs nine times as much as overestimation. Which differences between agents come from their models, and which come from their choices of loss?",
      "topic": "Bayesian Statistics & AI"
    },
    {
      "id": "dunson",
      "title": "The role of Bayesian statistics in the age of AI",
      "authors": "David B. Dunson",
      "journal": "Canadian Journal of Statistics",
      "year": 2026,
      "doi": "10.1002/cjs.70092",
      "hint": "Optional discussion essay. Dunson compares fine-tuning with borrowing information across groups. Where does that analogy break down when you need an uncertainty interval for a new group?",
      "topic": "Bayesian Statistics & AI"
    },
    {
      "id": "martingale",
      "title": "Martingale posterior distributions",
      "authors": "Fong, Holmes & Walker",
      "journal": "JRSS B",
      "year": 2023,
      "doi": "10.1093/jrsssb/qkad005",
      "topic": "Predictive Inference",
      "hint": "Read the introduction and Section 2.4. Write down three heads and two tails. At each step, choose an entry at random from the growing list and append a copy. Why does the long-run fraction of heads vary across runs?"
    },
    {
      "id": "modules",
      "title": "Cutting Feedback and Modularized Analyses in Generalized Bayesian Inference",
      "authors": "Frazier & Nott",
      "journal": "Bayesian Analysis",
      "year": 2025,
      "doi": "10.1214/24-BA1448",
      "hint": "Draw two models that share a parameter. If you trust one model more, which direction of feedback would you cut? Track what happens to uncertainty in the shared parameter.",
      "topic": "Generalized Bayes & Robustness"
    },
    {
      "id": "robust",
      "title": "Robust Generalised Bayesian Inference for Intractable Likelihoods",
      "authors": "Matsubara, Knoblauch, Briol & Oates",
      "journal": "JRSS B",
      "year": 2022,
      "doi": "10.1111/rssb.12500",
      "topic": "Generalized Bayes & Robustness",
      "hint": "Find the term that would be too expensive to compute in an ordinary likelihood. Follow one example of how the authors avoid evaluating it."
    },
    {
      "id": "holdout",
      "title": "Holdout predictive checks for Bayesian model criticism",
      "authors": "Moran, Blei & Ranganath",
      "journal": "JRSS B",
      "year": 2024,
      "doi": "10.1093/jrsssb/qkad105",
      "topic": "Model Criticism & Selection",
      "hint": "Draw a line between the observations that fit a model and the ones that check it. What changes if the same observation is on both sides?"
    },
    {
      "id": "elbo-selection",
      "title": "Bayesian model selection via mean-field variational approximation",
      "authors": "Zhang & Yang",
      "journal": "JRSS B",
      "year": 2024,
      "doi": "10.1093/jrsssb/qkad164",
      "hint": "Write the log marginal likelihood as the evidence lower bound plus a KL divergence. For two competing models, when could the approximation error reverse their ranking? Compare your example with the paper’s large-sample result.",
      "topic": "Model Criticism & Selection"
    },
    {
      "id": "laplace-lora",
      "title": "Bayesian Low-rank Adaptation for Large Language Models",
      "authors": "Yang, Robeyns, Wang & Aitchison",
      "journal": "ICLR",
      "year": 2024,
      "url": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/07c256a163a7559186ec1c71e95b9ec9-Abstract-Conference.html",
      "hint": "Read Sections 3.1 and 3.2 together. Mark the weights held fixed, then derive the Gaussian approximation to the posterior over the LoRA parameters. What uncertainty is missing from predictions made with this approximation?",
      "topic": "Bayesian Computation"
    },
    {
      "id": "sbc",
      "title": "Simulation-Based Calibration Checking for Bayesian Computation: The Choice of Test Quantities Shapes Sensitivity",
      "authors": "Modrák et al.",
      "journal": "Bayesian Analysis",
      "year": 2025,
      "doi": "10.1214/23-BA1404",
      "hint": "Suppose a broken sampler ignores the data and returns draws from the prior. Why can a rank check on a single parameter miss this bug? Try a check that also uses the simulated data.",
      "topic": "Bayesian Computation"
    },
    {
      "id": "psis",
      "title": "Pareto Smoothed Importance Sampling",
      "authors": "Vehtari, Simpson, Gelman, Yao & Gabry",
      "journal": "JMLR",
      "year": 2024,
      "url": "https://jmlr.org/papers/v25/19-556.html",
      "hint": "Start with the leave-one-out regression example. Derive the importance weights that turn full posterior draws into an approximation of the posterior with one observation omitted. When would you refit the model instead?",
      "topic": "Bayesian Computation"
    },
    {
      "id": "synthetic",
      "title": "Synthetic Likelihood in Misspecified Models",
      "authors": "Frazier, Nott & Drovandi",
      "journal": "JASA",
      "year": 2025,
      "doi": "10.1080/01621459.2024.2370594",
      "hint": "In the time series example, try to match both the variance and the lag-one autocovariance. Why might the synthetic likelihood posterior give little weight to the parameter that gets closest?",
      "topic": "Simulation-Based Inference"
    },
    {
      "id": "kowal",
      "title": "Bayesian subset selection and variable importance for interpretable prediction and classification",
      "authors": "Daniel R. Kowal",
      "journal": "JMLR",
      "year": 2022,
      "url": "https://jmlr.org/papers/v23/21-0403.html",
      "hint": "Imagine two predictors that can stand in for each other. Compare the smallest acceptable subset with the whole family of acceptable subsets. Which conclusions about variable importance survive?",
      "topic": "Shrinkage & Variable Selection"
    },
    {
      "id": "griffin",
      "title": "Expressing and Visualizing Model Uncertainty in Bayesian Variable Selection Using Cartesian Credible Sets",
      "authors": "Jim Griffin",
      "journal": "Bayesian Analysis",
      "year": 2025,
      "doi": "10.1214/25-BA1568",
      "hint": "Imagine two highly correlated predictors. Each appears in half the models. Do the models tend to include both, or just one at a time? Look for what a joint credible set can tell us.",
      "topic": "Shrinkage & Variable Selection"
    },
    {
      "id": "arr2",
      "title": "The ARR2 Prior: Flexible Predictive Prior Definition for Bayesian Auto-Regressions",
      "authors": "Kohns, Kallioinen, McLatchie & Vehtari",
      "journal": "Bayesian Analysis",
      "year": 2026,
      "doi": "10.1214/25-BA1512",
      "hint": "Suppose you expect the past to explain about half of the variation in a time series. How would you distribute that signal across many lags? Look at how a prior on R² translates into shrinkage.",
      "topic": "Shrinkage & Variable Selection"
    },
    {
      "id": "multiview",
      "title": "Product centred Dirichlet processes for Bayesian multiview clustering",
      "authors": "Dombowsky & Dunson",
      "journal": "JRSS B",
      "year": 2025,
      "doi": "10.1093/jrsssb/qkaf021",
      "hint": "Draw two partitions of the same six people, one from each data source. Compare the cases in which the partitions are identical or independent. How does the product centred Dirichlet process let the data inform the dependence between them?",
      "topic": "Bayesian Nonparametrics"
    },
    {
      "id": "perturbations",
      "title": "Adaptive Nonparametric Perturbations of Parametric Models with Generalized Bayes",
      "authors": "Wu, Weinstein, Salehi, Wang & Blei",
      "journal": "JMLR",
      "year": 2026,
      "url": "https://www.jmlr.org/papers/v27/25-1832.html",
      "hint": "Suppose a normal model captures the center of a distribution but misses its upper tail. Would you allow the same departure from the model when estimating the median and the 99th percentile?",
      "topic": "Bayesian Nonparametrics"
    },
    {
      "id": "corrections",
      "title": "Semiparametric posterior corrections",
      "authors": "Yiu, Fong, Holmes & Rousseau",
      "journal": "JRSS B",
      "year": 2025,
      "doi": "10.1093/jrsssb/qkaf005",
      "hint": "Start with the mean of a partially observed outcome. What can go wrong with an interval for that mean even when predictions look good? Trace the correction applied to one posterior draw.",
      "topic": "Posterior Asymptotics"
    },
    {
      "id": "asymptotics",
      "title": "Asymptotics for a class of parametric martingale posteriors",
      "authors": "Fong & Yiu",
      "journal": "Biometrika",
      "year": 2026,
      "doi": "10.1093/biomet/asag007",
      "topic": "Posterior Asymptotics",
      "hint": "Compare the two central limit theorems. Which one helps with computation? Which describes the shape of the posterior as more data arrive?"
    },
    {
      "id": "tabpfn",
      "title": "Accurate predictions on small data with a tabular foundation model",
      "authors": "Hollmann et al.",
      "journal": "Nature",
      "year": 2025,
      "doi": "10.1038/s41586-024-08328-6",
      "hint": "Follow one synthetic dataset through Figure 1. The distribution of training tasks acts as a prior. If those tasks almost never include a rare outcome, what might happen to TabPFN’s predictions on a new dataset?",
      "topic": "Bayesian Statistics & AI",
      "archived": true
    },
    {
      "id": "boxlm",
      "title": "Automated Statistical Model Discovery with Language Models",
      "authors": "Li, Fox & Goodman",
      "journal": "ICML",
      "year": 2024,
      "url": "https://proceedings.mlr.press/v235/li24v.html",
      "hint": "In Figure 1, BoxLM gives a language model posterior predictive means and variances to help it critique a model. Imagine two distributions that agree on both but differ in their tails. What would you show the critic next?",
      "topic": "Bayesian Statistics & AI",
      "archived": true
    },
    {
      "id": "prediction",
      "title": "A Cheat Sheet for Bayesian Prediction",
      "authors": "Clarke & Yao",
      "journal": "Statistical Science",
      "year": 2025,
      "doi": "10.1214/24-STS951",
      "hint": "Imagine predicting tomorrow’s rainfall. Would you report a number, an interval or a full distribution? Look for how the choice of a scoring rule changes what counts as a good forecast.",
      "topic": "Predictive Inference",
      "archived": true
    },
    {
      "id": "generative",
      "title": "Bayesian Inference for Misspecified Generative Models",
      "authors": "Nott, Drovandi & Frazier",
      "journal": "Annual Review of Statistics and Its Application",
      "year": 2024,
      "doi": "10.1146/annurev-statistics-040522-015915",
      "hint": "Choose an example where one part of a model is less reliable than the rest. Which information should still pass between the parts, and what could go wrong if all of it does?",
      "topic": "Generalized Bayes & Robustness",
      "archived": true
    },
    {
      "id": "projection",
      "title": "Advances in Projection Predictive Inference",
      "authors": "McLatchie, Rögnvaldsson, Weber & Vehtari",
      "journal": "Statistical Science",
      "year": 2025,
      "doi": "10.1214/24-STS949",
      "hint": "Suppose a model with 30 predictors works well. How could you pick just three that preserve most of its predictive accuracy? Look at what the smaller model learns from the reference model.",
      "topic": "Model Criticism & Selection",
      "archived": true
    },
    {
      "id": "rashomon",
      "title": "Position: Amazing Things Come From Having Many Good Models",
      "authors": "Rudin et al.",
      "journal": "ICML",
      "year": 2024,
      "url": "https://proceedings.mlr.press/v235/rudin24a.html",
      "hint": "Two models predict equally well but disagree about which variables matter. Compare membership in a Rashomon set with posterior model probability. Would the two criteria favor the same models?",
      "topic": "Model Criticism & Selection",
      "archived": true
    },
    {
      "id": "amortized",
      "title": "Neural Methods for Amortized Inference",
      "authors": "Zammit-Mangion, Sainsbury-Dale & Huser",
      "journal": "Annual Review of Statistics and Its Application",
      "year": 2025,
      "doi": "10.1146/annurev-statistics-112723-034123",
      "hint": "Start with Section 2. Suppose the same simulator will be used for a thousand new datasets. Which computations could a neural network learn once, and which must still be done for each dataset?",
      "topic": "Simulation-Based Inference",
      "archived": true
    },
    {
      "id": "bissiri",
      "title": "A general framework for updating belief distributions",
      "authors": "Bissiri, Holmes & Walker",
      "journal": "JRSS B",
      "year": 2016,
      "doi": "10.1111/rssb.12158",
      "topic": "Generalized Bayes & Robustness",
      "hint": "Take a set of observations and try updating a prior using squared error, then absolute error. Which quantity does each loss target? Check that updating in two batches gives the same answer as updating all at once.",
      "archived": true
    },
    {
      "id": "vi",
      "title": "Variational Inference: A Review for Statisticians",
      "authors": "Blei, Kucukelbir & McAuliffe",
      "journal": "JASA",
      "year": 2017,
      "doi": "10.1080/01621459.2017.1285773",
      "topic": "Bayesian Computation",
      "hint": "Start with the objective in Section 2. Approximate a tilted Gaussian with independent factors. Compare the marginal spreads before tackling the algorithm.",
      "archived": true
    },
    {
      "id": "horseshoe",
      "title": "The horseshoe estimator for sparse signals",
      "authors": "Carvalho, Polson & Scott",
      "journal": "Biometrika",
      "year": 2010,
      "doi": "10.1093/biomet/asq017",
      "topic": "Shrinkage & Variable Selection",
      "hint": "Use one very large signal and nine noisy ones. Trace the global and local scales separately and ask how one coefficient can escape shrinkage.",
      "archived": true
    },
    {
      "id": "ferguson",
      "title": "A Bayesian Analysis of Some Nonparametric Problems",
      "authors": "Ferguson",
      "journal": "Annals of Statistics",
      "year": 1973,
      "doi": "10.1214/aos/1176342360",
      "topic": "Bayesian Nonparametrics",
      "hint": "Split a sample space into three bins. Update a Dirichlet distribution on their probabilities, then ask what has to stay consistent if a bin is split again.",
      "archived": true
    },
    {
      "id": "rates",
      "title": "Convergence rates of posterior distributions",
      "authors": "Ghosal, Ghosh & van der Vaart",
      "journal": "Annals of Statistics",
      "year": 2000,
      "doi": "10.1214/aos/1016218228",
      "topic": "Posterior Asymptotics",
      "hint": "Read the first theorem and name the jobs of the prior mass and complexity assumptions. Before the proof, calculate how fast the uncertainty in a normal mean shrinks.",
      "archived": true
    }
  ],
  "suggestions": [],
  "comments": []
};
