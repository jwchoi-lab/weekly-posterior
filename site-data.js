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
    "venue": "Somewhere at Harvard",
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
      "id": "miller-2021",
      "title": "Asymptotic Normality, Concentration, and Coverage of Generalized Posteriors",
      "authors": "Jeffrey W. Miller",
      "journal": "JMLR",
      "year": 2021,
      "url": "https://jmlr.org/papers/v22/20-469.html",
      "topic": "Asymptotic Theory"
    },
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
    },
    {
      "id": "modules",
      "title": "Cutting Feedback and Modularized Analyses in Generalized Bayesian Inference",
      "authors": "Frazier & Nott",
      "journal": "Bayesian Analysis",
      "year": 2025,
      "doi": "10.1214/24-BA1448",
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
    },
    {
      "id": "holdout",
      "title": "Holdout predictive checks for Bayesian model criticism",
      "authors": "Moran, Blei & Ranganath",
      "journal": "JRSS B",
      "year": 2024,
      "doi": "10.1093/jrsssb/qkad105",
      "topic": "Model Criticism & Selection",
    },
    {
      "id": "elbo-selection",
      "title": "Bayesian model selection via mean-field variational approximation",
      "authors": "Zhang & Yang",
      "journal": "JRSS B",
      "year": 2024,
      "topic": "Model Criticism & Selection"
    },
    {
      "id": "laplace-lora",
      "title": "Bayesian Low-rank Adaptation for Large Language Models",
      "authors": "Yang, Robeyns, Wang & Aitchison",
      "journal": "ICLR",
      "year": 2024,
      "url": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/07c256a163a7559186ec1c71e95b9ec9-Abstract-Conference.html",
      "topic": "Bayesian Computation"
    },
    {
      "id": "sbc",
      "title": "Simulation-Based Calibration Checking for Bayesian Computation: The Choice of Test Quantities Shapes Sensitivity",
      "authors": "Modrák et al.",
      "journal": "Bayesian Analysis",
      "year": 2025,
      "doi": "10.1214/23-BA1404",
      "topic": "Bayesian Computation"
    },
    {
      "id": "psis",
      "title": "Pareto Smoothed Importance Sampling",
      "authors": "Vehtari, Simpson, Gelman, Yao & Gabry",
      "journal": "JMLR",
      "year": 2024,
      "url": "https://jmlr.org/papers/v25/19-556.html",
      "topic": "Bayesian Computation"
    },
    {
      "id": "synthetic",
      "title": "Synthetic Likelihood in Misspecified Models",
      "authors": "Frazier, Nott & Drovandi",
      "journal": "JASA",
      "year": 2025,
      "doi": "10.1080/01621459.2024.2370594",
      "topic": "Simulation-Based Inference"
    },
    {
      "id": "kowal",
      "title": "Bayesian subset selection and variable importance for interpretable prediction and classification",
      "authors": "Daniel R. Kowal",
      "journal": "JMLR",
      "year": 2022,
      "url": "https://jmlr.org/papers/v23/21-0403.html",
      "topic": "Shrinkage & Variable Selection"
    },
    {
      "id": "griffin",
      "title": "Expressing and Visualizing Model Uncertainty in Bayesian Variable Selection Using Cartesian Credible Sets",
      "authors": "Jim Griffin",
      "journal": "Bayesian Analysis",
      "year": 2025,
      "doi": "10.1214/25-BA1568",
      "topic": "Shrinkage & Variable Selection"
    },
    {
      "id": "arr2",
      "title": "The ARR2 Prior: Flexible Predictive Prior Definition for Bayesian Auto-Regressions",
      "authors": "Kohns, Kallioinen, McLatchie & Vehtari",
      "journal": "Bayesian Analysis",
      "year": 2026,
      "doi": "10.1214/25-BA1512",
      "topic": "Shrinkage & Variable Selection"
    },
    {
      "id": "multiview",
      "title": "Product centred Dirichlet processes for Bayesian multiview clustering",
      "authors": "Dombowsky & Dunson",
      "journal": "JRSS B",
      "year": 2025,
      "doi": "10.1093/jrsssb/qkaf021",
      "topic": "Bayesian Nonparametrics"
    },
    {
      "id": "perturbations",
      "title": "Adaptive Nonparametric Perturbations of Parametric Models with Generalized Bayes",
      "authors": "Wu, Weinstein, Salehi, Wang & Blei",
      "journal": "JMLR",
      "year": 2026,
      "url": "https://www.jmlr.org/papers/v27/25-1832.html",
      "topic": "Bayesian Nonparametrics"
    },
    {
      "id": "corrections",
      "title": "Semiparametric posterior corrections",
      "authors": "Yiu, Fong, Holmes & Rousseau",
      "journal": "JRSS B",
      "year": 2025,
      "doi": "10.1093/jrsssb/qkaf005",
      "topic": "Asymptotic Theory"
    },
    {
      "id": "asymptotics",
      "title": "Asymptotics for a class of parametric martingale posteriors",
      "authors": "Fong & Yiu",
      "journal": "Biometrika",
      "year": 2026,
      "doi": "10.1093/biomet/asag007",
      "topic": "Asymptotic Theory",
    },
    {
      "id": "tabpfn",
      "title": "Accurate predictions on small data with a tabular foundation model",
      "authors": "Hollmann et al.",
      "journal": "Nature",
      "year": 2025,
      "doi": "10.1038/s41586-024-08328-6",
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
      "archived": true
    },
    {
      "id": "ferguson",
      "title": "A Bayesian Analysis of Some Nonparametric Problems",
      "authors": "Ferguson",
      "journal": "Annals of Statistics",
      "year": 1973,
      "doi": "10.1214/aos/1176342360",
      "archived": true
    },
    {
      "id": "rates",
      "title": "Convergence rates of posterior distributions",
      "authors": "Ghosal, Ghosh & van der Vaart",
      "journal": "Annals of Statistics",
      "year": 2000,
      "doi": "10.1214/aos/1016218228",
      "topic": "Asymptotic Theory",
      "archived": true
    }
  ],
  "suggestions": [],
  "comments": []
};
