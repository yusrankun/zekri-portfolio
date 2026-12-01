export type ProjectSection = {
  heading: string;
  content?: string;
  bullets?: string[];
};

export type Project = {
  slug: string;
  n: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  result: string;
  shortResult?: string;
  images: string[];
  sections?: ProjectSection[];
};

export const projects: Project[] = [  

  {
    slug: "adarasaphoto-website",
    n: "01",
    category: "FULL-STACK WEB DEVELOPMENT",
    title: "Adarasaphoto Website",
    description:
        "Developed a full-stack photography service booking website to help Adarasaphoto promote its photography services and provide customers with an accessible platform to explore available packages and submit booking requests. Built with HTML5, CSS3, and JavaScript on the frontend, native PHP on the backend, and MySQL for database management. The booking functionality is integrated with the backend, allowing submitted customer booking data to be processed and stored in the database.",
    stack: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Native PHP",
        "MySQL",
        "XAMPP",
    ],
    result:
        "Successfully developed a functional photography service booking website with integrated PHP backend and MySQL database, enabling customers to submit booking requests and store their booking information.",
    shortResult: 
        "Photography service booking platform.",
    images: [
        "Adarasaphoto-Website-1.png",
        "Adarasaphoto-Website-2.png",
        "Adarasaphoto-Website-3.png",
    ],
  },
  {
    slug: "babeh-kos",
    n: "02",
    category: "UI/UX DESIGN · FIGMA",
    title: "Babeh Kos",
    description:
        "Designed a user-interface concept for a boarding-house website using Figma. The project focuses on presenting a digital rental experience through interface designs covering accommodation discovery and the booking journey, with an emphasis on clear navigation and accessible information.",
    stack: [
        "Figma",
        "UI Design",
        "UX Design",
        "Wireframing",
        "Prototyping",
    ],
    shortResult: "Website interface prototype.",
    result:
        "Produced a visual website interface prototype for Babeh Kos using Figma, covering the key screens of the boarding-house rental discovery and booking experience. The design provides a visual foundation for how prospective tenants can explore accommodation options and navigate the rental journey.",
    images: [
        "Babehkos-1.jpg",
        "Babehkos-2.jpg",
        "Babehkos-3.jpg",
        "Babehkos-4.jpg",
        "Babehkos-5.jpg",
        "Babehkos-6.jpg",
        "Babehkos-7.jpg",
        "Babehkos-8.jpg",
        "Babehkos-9.jpg",
        "Babehkos-10.jpg",
        "Babehkos-11.jpg",
        "Babehkos-12.jpg",
    ],
    sections: [
        {
        heading: "Project Background & Objectives",
        content:
            "Babeh Kos is a UI/UX design project focused on creating a website concept for boarding-house rental discovery. The objective is to provide a structured digital experience where prospective tenants can explore accommodation options and understand the booking journey through a clear and accessible interface.",
        },
        {
        heading: "Design Scope",
        content:
            "The project covers the key interface screens involved in the boarding-house discovery and booking experience. The design work focuses on organizing information, establishing visual hierarchy, and creating a consistent interface across the proposed website screens.",
        bullets: [
            "Boarding-house rental discovery interface.",
            "Accommodation information presentation.",
            "User navigation across the rental experience.",
            "Booking journey interface design.",
        ],
        },
        {
        heading: "UI/UX Design Approach",
        content:
            "The interface was designed in Figma, with attention to layout consistency, information presentation, and navigation between the main stages of the rental experience. The resulting screens serve as a visual representation of the proposed website interface.",
        },
        {
        heading: "Design Deliverables",
        bullets: [
            "Figma-based website interface design.",
            "Visual documentation of the proposed user experience.",
            "A collection of 12 project screenshots documenting the design.",
        ],
        },
    ],
  },
  {
    slug: "car-price-prediction",
    n: "03",
    category: "MACHINE LEARNING · REGRESSION",
    title: "Car Price Prediction",
    description:
      "Developed a machine learning model to predict used car prices using a dataset of 19,237 vehicle records. The project involved data cleaning, exploratory data analysis, outlier handling, feature engineering, and target variable log transformation. LightGBM was selected through model evaluation and integrated into a Streamlit application for interactive price prediction.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "LightGBM",
      "Streamlit",
    ],
    shortResult: "Used car price prediction application powered by LightGBM.",
    result:
      "Developed a used car price prediction model using LightGBM, achieving a test R² score of approximately 0.74 with minimal overfitting. The trained model was integrated into a Streamlit application, allowing users to input vehicle specifications and obtain estimated used car prices.",
    images: [
      "cover.png",
      "CPR-1.png",
      "CPR-2.png",
      "CPR-3.png",
      "CPR-4.png",
      "CPR-5.png",
      "CPR-6.png",
      "CPR-7.png",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "Used car prices vary depending on several factors, including vehicle specifications and characteristics. This project aims to develop a machine learning model that can estimate used car prices based on historical vehicle data. The resulting model is also integrated into an interactive application to make price estimation more accessible.",
      },
      {
        heading: "Dataset & Data Preparation",
        content:
          "The project uses a dataset containing 19,237 used car records. Data preparation was performed to improve data quality and prepare the dataset for regression modeling.",
        bullets: [
          "Exploratory Data Analysis (EDA) to understand the dataset and identify patterns.",
          "Data cleaning and handling of outliers.",
          "Preparation and transformation of features.",
          "Log transformation of the target price variable.",
        ],
      },
      {
        heading: "Feature Engineering",
        content:
          "Feature engineering was conducted to prepare vehicle attributes for the prediction model. The process focused on transforming the available data into a suitable representation for machine learning.",
      },
      {
        heading: "Model Development & Evaluation",
        content:
          "Several modeling experiments were evaluated to identify a suitable regression algorithm for used car price prediction. LightGBM was selected as the final model based on its performance on the test dataset.",
        bullets: [
          "LightGBM used as the final regression model.",
          "Test R² score of approximately 0.74.",
          "Model performance evaluated using training and testing results.",
          "Minimal overfitting observed in the final model.",
        ],
      },
      {
        heading: "Model Deployment",
        content:
          "The trained model was integrated into a Streamlit application. The application provides an interactive interface where users can enter vehicle specifications and receive estimated used car prices based on the model's predictions.",
      },
    ],
  },
  {
    slug: "cnn-pest-detection",
    n: "04",
    category: "COMPUTER VISION · DEEP LEARNING",
    title: "CNN-Based Pest Detection on Mustard Greens",
    description:
      "Built an image-classification workflow to identify pest conditions on mustard greens. The project uses NASNetMobile transfer learning with additional fully connected layers, batch normalization, dropout, and image augmentation to support model generalization.",
    stack: ["Python", "TensorFlow", "Keras", "NASNetMobile", "CNN"],
    shortResult: "NASNetMobile-based CNN image-classification prototype.",
    result:
      "Developed an image-based pest classification prototype using NASNetMobile transfer learning. The documented workflow covers model architecture and image augmentation; no verified accuracy score is provided in the project source.",
    images: [
      "CNN-Sawi-4.png",
      "CNN-Sawi-1.png",
      "CNN-Sawi-2.png",
      "CNN-Sawi-3.png",
      "CNN-Sawi-5.png",
      "CNN-Sawi-6.png",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "This project explores the use of deep learning to identify pest conditions on mustard greens from images. The objective is to develop an image-classification workflow that can support plant-condition monitoring.",
      },
      {
        heading: "Model Architecture",
        content:
          "The model uses NASNetMobile transfer learning, with additional fully connected layers, batch normalization, and dropout to adapt the architecture to the image-classification task.",
      },
      {
        heading: "Training Strategy",
        content:
          "Image augmentation is incorporated into the training workflow to introduce variation in the training images and support model generalization.",
      },
      {
        heading: "Project Outcome",
        content:
          "The project delivers a CNN-based image-classification prototype for mustard-green pest detection. The available source does not state a verified evaluation metric, so no accuracy figure is claimed.",
      },
    ],
  },
  {
    slug: "customer-churn-analysis",
    n: "05",
    category: "DATA ANALYTICS · CLASSIFICATION",
    title: "Customer Churn Analysis",
    description:
      "Analyzed customer churn through exploratory data analysis, feature insights, and machine-learning classification. The analysis investigated customer tenure, total charges, and payment-method patterns, then compared classification models to identify a suitable churn prediction approach.",
    stack: [
      "Python",
      "EDA",
      "Logistic Regression",
      "Random Forest",
      "XGBoost",
    ],
    shortResult: "Logistic Regression achieved a ROC-AUC score of approximately 0.85.",
    result:
      "Logistic Regression achieved a ROC-AUC score of approximately 0.85 in the documented model comparison. The analysis also explored the relationship between churn and customer characteristics, including tenure, total charges, and payment method.",
    images: [
      "CCA-1.png",
      "CCA-2.png",
      "CCA-3.png",
      "CCA-4.png",
      "CCA-5.png",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "Customer churn can affect business performance and customer retention. This project analyzes customer data to understand churn patterns and evaluate machine-learning classification models for identifying customers who may be at risk of leaving.",
      },
      {
        heading: "Exploratory Data Analysis",
        content:
          "Exploratory data analysis was used to investigate customer characteristics and their relationship with churn, with particular attention to tenure, total charges, and payment methods.",
      },
      {
        heading: "Model Development & Evaluation",
        content:
          "The project compared Logistic Regression, Random Forest, and XGBoost classification approaches. Logistic Regression achieved a ROC-AUC score of approximately 0.85 in the documented results.",
      },
      {
        heading: "Project Outcome",
        content:
          "The analysis combines customer-behavior insights with a classification model, providing a basis for understanding churn patterns and identifying potential customer-retention opportunities.",
      },
    ],
  },
  {
    slug: "customer-segmentation-recommendation",
    n: "06",
    category: "MACHINE LEARNING · CUSTOMER ANALYTICS",
    title: "Customer Segmentation & Recommendation System",
    description:
      "Developed a product recommendation approach based on customer purchasing behavior within clusters. For each cluster, the system identifies popular products and recommends items that an individual customer has not previously purchased, supporting more personalized product discovery.",
    stack: [
      "Python",
      "Clustering",
      "Customer Analytics",
      "Recommendation System",
    ],
    shortResult: "Top-three popular product recommendations per customer.",
    result:
      "Designed a cluster-based recommendation approach that suggests the top three popular products within a customer's cluster, excluding products the customer has already purchased. The project also separates a small outlier group representing 5% of customers from the main segmentation analysis.",
    images: [
      "CS-1.png",
      "CS-2.png",
      "CS-3.png",
      "CS-4.png",
      "image (10).png",
      "image (11).png",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "The project explores how customer purchasing behavior can be used to create customer segments and generate product recommendations that are more relevant to each customer.",
      },
      {
        heading: "Customer Segmentation",
        content:
          "Customers are grouped based on purchasing behavior. A separate outlier group representing 5% of customers is identified, while the main recommendation approach focuses on the remaining customer groups.",
      },
      {
        heading: "Recommendation Approach",
        content:
          "For each customer, the system considers popular products within the customer's cluster and filters out products already purchased.",
        bullets: [
          "Identify popular products within each customer cluster.",
          "Exclude products already purchased by the customer.",
          "Recommend the top three remaining products.",
        ],
      },
      {
        heading: "Project Outcome",
        content:
          "The project demonstrates a customer-segmentation-based recommendation approach that combines cluster-level product popularity with individual purchase history.",
      },
    ],
  },
  {
    slug: "data-annotator-autonomous-driving",
    n: "07",
    category: "AI DATA ANNOTATION · AUTONOMOUS DRIVING",
    title: "Data Annotation for Autonomous Driving",
    description:
      "Contributed to autonomous-driving AI development through annotation and validation of computer-vision and LiDAR datasets. The documented work includes 2D traffic-sign bounding boxes, 3D object detection, and occlusion-related annotation examples.",
    stack: [
      "2D Bounding Box",
      "LiDAR",
      "3D Object Detection",
      "Traffic Sign Annotation",
      "Quality Assurance",
    ],
    shortResult: "2D and 3D annotation workflows for autonomous-driving datasets.",
    result:
      "Completed annotation and validation tasks across 2D traffic-sign and 3D/LiDAR workflows. The portfolio documents traffic-sign bounding boxes, 3D object detection, and occlusion-related examples, along with quality-review activities.",
    images: [
      "2D- Traffic-Sign-1.jpeg",
      "2D- Traffic-Sign-2.jpeg",
      "3D-Object-Detection-1.jpeg",
      "3D-Object-Detection-2.jpeg",
      "3D-Object-Detection-3.jpeg",
      "Occlusion-1.jpeg",
      "Occlusion-2.jpeg",
      "Occlusion-3.jpeg",
      "Occlusion-4.jpeg",
    ],
    sections: [
      {
        heading: "Project Context",
        content:
          "This portfolio entry documents practical AI data-annotation work for autonomous-driving applications. The tasks involve preparing image and spatial data for computer-vision model development.",
      },
      {
        heading: "2D Traffic-Sign Annotation",
        content:
          "Annotated traffic signs in 2D images using bounding boxes to identify and localize traffic-sign objects in driving scenes.",
      },
      {
        heading: "3D & LiDAR Annotation",
        content:
          "Worked with 3D object-detection and LiDAR annotation workflows. The portfolio examples include 3D object annotations and occlusion-related cases.",
      },
      {
        heading: "Quality Assurance",
        content:
          "The documented workflow includes annotation, review, and rework activities to support labeling consistency and data quality.",
      },
      {
        heading: "Project Outcome",
        content:
          "The portfolio demonstrates hands-on experience with image-based and spatial annotation tasks used in autonomous-driving AI workflows.",
      },
    ],
  },
  {
    slug: "house-price-prediction",
    n: "08",
    category: "MACHINE LEARNING · REGRESSION",
    title: "House Price Prediction",
    description:
      "Compared regression models to estimate house prices through a workflow covering exploratory data analysis, data cleaning, transformation, feature engineering, and model evaluation. The evaluated algorithms included Lasso, Ridge, LightGBM, and XGBoost.",
    stack: ["Python", "Lasso", "Ridge", "LightGBM", "XGBoost"],
    shortResult: "XGBoost achieved an R² score of approximately 0.90 and RMSE of 0.12.",
    result:
      "XGBoost Regressor achieved the best documented performance, with an R² score of approximately 0.90 and RMSE of approximately 0.12. The project also evaluated Lasso, Ridge, and LightGBM as alternative regression approaches.",
    images: [
      "HPR-1.png",
      "HPR-2.png",
      "HPR-3.png",
      "HPR-4.png",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "This project applies regression techniques to estimate house prices from property-related data. The objective is to compare different algorithms and identify a model with strong predictive performance.",
      },
      {
        heading: "Data Preparation",
        content:
          "The workflow includes exploratory data analysis, data cleaning, transformation, and feature engineering to prepare the dataset for regression modeling.",
      },
      {
        heading: "Model Comparison",
        content:
          "Lasso, Ridge, LightGBM, and XGBoost were evaluated as candidate regression models.",
      },
      {
        heading: "Evaluation & Outcome",
        content:
          "XGBoost Regressor achieved the best documented result, with an R² score of approximately 0.90 and RMSE of approximately 0.12.",
      },
    ],
  },
  {
    slug: "looker-studio-dashboard",
    n: "09",
    category: "DATA ANALYTICS · DASHBOARD",
    title: "Looker Studio Dashboard",
    description:
      "Created a data-visualization dashboard in Looker Studio. The project documentation presents the dashboard interface through visual screenshots, demonstrating the use of a business-intelligence tool to organize information into a visual report.",
    stack: ["Looker Studio", "Data Visualization", "Dashboard Reporting"],
    shortResult: "Looker Studio dashboard for visual data reporting.",
    result:
      "Produced a Looker Studio dashboard documented through two project screenshots. The available source confirms the dashboard and visualization work but does not specify the dataset, business domain, or a quantitative impact.",
    images: [
      "Looker-Studio-1.png",
      "Looker-Studio-2.png",
    ],
    sections: [
      {
        heading: "Project Overview",
        content:
          "This project demonstrates the use of Looker Studio to present information through a dashboard interface.",
      },
      {
        heading: "Dashboard & Visualization",
        content:
          "The documented dashboard screenshots show the visual reporting output created in Looker Studio. The project focuses on organizing information into a visual format for review.",
      },
      {
        heading: "Project Outcome",
        content:
          "The result is a Looker Studio dashboard visualization. The available project source does not provide further details about the underlying dataset or measured business outcomes.",
      },
    ],
  },
  {
    slug: "maribelajar-powerbi-dashboard",
    n: "10",
    category: "DATA ANALYTICS · BUSINESS INTELLIGENCE",
    title: "Maribelajar Project — Power BI",
    description:
      "Developed Power BI dashboard work during the Data Analyst internship at PT Maribelajar Indonesia Cerdas. The project documentation includes dashboard screenshots and Power BI learning materials, demonstrating the use of business-intelligence tools for data visualization and reporting.",
    stack: ["Power BI", "Data Analytics", "Data Visualization", "Dashboard Reporting"],
    shortResult: "Power BI dashboard development during a Data Analyst internship.",
    result:
      "Created Power BI dashboard visualizations as part of the internship activities at PT Maribelajar Indonesia Cerdas. The available portfolio material documents dashboard work and related Power BI learning materials.",
    images: [
      "Maribelajar-1.png",
      "Maribelajar-2.png",
      "Maribelajar-3.png",
      "Maribelajar-4.png",
      "Maribelajar-5.png",
      "Maribelajar-Pengenalan-PowerBI.png",
      "Maribelajar-Pengenalan-PowerBI-2.png",
    ],
    sections: [
      {
        heading: "Project Context",
        content:
          "This work was completed during the Data Analyst internship at PT Maribelajar Indonesia Cerdas. The portfolio documents dashboard development activities and Power BI learning materials.",
      },
      {
        heading: "Dashboard Development",
        content:
          "Microsoft Power BI was used to create dashboard visualizations and present information through report views.",
      },
      {
        heading: "Project Outcome",
        content:
          "The project demonstrates practical experience creating and documenting dashboard visualizations using Power BI during a Data Analyst internship.",
      },
    ],
  },
  {
    slug: "ai-traffic-monitoring-dashboard",
    n: "11",
    category: "COMPUTER VISION · DATA ENGINEERING",
    title: "Monitoring Dashboard with AI Workflow",
    description:
      "An intelligent traffic-monitoring project combining computer-vision-based traffic analysis, data processing, and dashboard-oriented monitoring. The broader implementation processes traffic images, structures object-detection outputs, and stores records in PostgreSQL for downstream analysis.",
    stack: [
      "Python",
      "Computer Vision",
      "Object Detection",
      "ETL",
      "PostgreSQL",
      "Docker",
    ],
    shortResult: "Processed 100 images and stored 750 detection records in PostgreSQL.",
    result:
      "In the documented processing run, 100 traffic images generated 750 object detections. The ETL dataset contained 750 rows and 14 columns: 544 vehicle detections, 156 traffic-control detections, and 50 other detections. The 750 records were loaded into PostgreSQL and verified with a database count query.",
    images: [
      "Intelligent-Traffic-Monitoring-1.jpeg",
      "Intelligent-Traffic-Monitoring-2.jpeg",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "The project explores an intelligent traffic-monitoring workflow that transforms traffic imagery into structured detection data for storage and analysis.",
      },
      {
        heading: "Computer Vision Processing",
        content:
          "A documented processing run covered 100 traffic images and generated 750 object detections.",
        bullets: [
          "Vehicle: 544 detections.",
          "Traffic control: 156 detections.",
          "Other: 50 detections.",
        ],
      },
      {
        heading: "ETL & Data Storage",
        content:
          "The detection outputs were transformed into a dataset containing 750 rows and 14 columns. PostgreSQL was used as the data store, with the database environment running through Docker.",
      },
      {
        heading: "Validation & Outcome",
        content:
          "A database count query confirmed that 750 records were loaded into the traffic_detections table, validating the documented image-processing-to-database workflow.",
      },
    ],
  },
  {
    slug: "pesan-murni",
    n: "12",
    category: "UI/UX DESIGN · FIGMA",
    title: "Pesan Murni",
    description:
      "Designed a web-based UI/UX concept for a Murni Jaya bus-ticket booking application using the design-thinking method. The project focuses on presenting a clear and user-friendly ticket-reservation journey through a Figma interface prototype.",
    stack: ["Figma", "Design Thinking", "UI/UX Design"],
    shortResult: "Figma UI/UX prototype for a Murni Jaya bus-ticket booking experience.",
    result:
      "Produced a Figma-based interface concept for the Pesan Murni bus-ticket booking application. The design presents a proposed digital booking experience intended to make the ticket-reservation journey clearer and more convenient.",
    images: [
      "Pesan-Murni-1.jpg",
      "Pesan-Murni-2.jpg",
      "Pesan-Murni-3.jpg",
      "Pesan-Murni-4.jpg",
      "Pesan-Murni-5.jpg",
      "Pesan-Murni-6.jpg",
      "Pesan-Murni-7.jpg",
      "Pesan-Murni-8.jpg",
      "Pesan-Murni-9.jpg",
      "Pesan-Murni-10.jpg",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "Pesan Murni is a proposed web-based bus-ticket booking experience for Murni Jaya. The objective is to improve the clarity and convenience of the ticket-reservation journey through a user-friendly interface.",
      },
      {
        heading: "Design Method",
        content:
          "The project uses the design-thinking method to develop the proposed UI/UX solution. Figma was used to create the interface concept.",
      },
      {
        heading: "Design Scope",
        content:
          "The work focuses on the interface concept and the proposed user journey for a bus-ticket booking application. It is presented as a design prototype.",
      },
      {
        heading: "Project Outcome",
        content:
          "The result is a Figma UI/UX concept for the Pesan Murni bus-ticket booking experience.",
      },
    ],
  },
  {
    slug: "azure-recommendation-system",
    n: "13",
    category: "MACHINE LEARNING · MICROSOFT AZURE",
    title: "Recommendation System with Microsoft Azure",
    description:
      "Worked on a recommendation-system project documented with an Azure recommendation-engine pipeline, testing results, and NDCG evaluation. The project materials demonstrate the use of Microsoft Azure services in a recommendation-system workflow.",
    stack: [
      "Microsoft Azure",
      "Azure Machine Learning",
      "Azure SQL Database",
      "Recommendation System",
      "NDCG",
    ],
    shortResult: "Azure-based recommendation-engine workflow and evaluation.",
    result:
      "Documented a recommendation-engine pipeline, testing results, and NDCG evaluation as part of a Microsoft Azure recommendation-system project. The available source does not provide a readable numerical NDCG value, so no specific score is claimed.",
    images: [
      "RecomEngine-Pipeline2.jpg",
      "Hasil Testing.jpg",
      "NDCG Score.jpg",
    ],
    sections: [
      {
        heading: "Project Overview",
        content:
          "This project documents a recommendation-system workflow using Microsoft Azure services. The available materials include a recommendation-engine pipeline, testing results, and an NDCG evaluation.",
      },
      {
        heading: "Technology & Workflow",
        content:
          "The documented technology stack includes Microsoft Azure and Azure Machine Learning, with Azure SQL Database included in the project materials.",
      },
      {
        heading: "Testing & Evaluation",
        content:
          "The portfolio contains testing output and an NDCG evaluation screenshot. The exact numerical NDCG score is not available as readable text in the source, so it is not reproduced here.",
      },
      {
        heading: "Project Outcome",
        content:
          "The project demonstrates a documented Azure-based recommendation-engine workflow, including pipeline, testing, and evaluation artifacts.",
      },
    ],
  },
  {
    slug: "bert-honkai-star-rail-sentiment",
    n: "14",
    category: "NLP · PUBLISHED RESEARCH",
    title: "Sentiment Analysis with BERT on Honkai: Star Rail",
    description:
      "Applied BERT to Indonesian-language Google Play Store reviews of Honkai: Star Rail. The research workflow covered data collection, labeling, preprocessing, dataset splitting, model training, and evaluation across negative, neutral, and positive sentiment classes.",
    stack: ["Python", "BERT", "NLP", "Text Classification"],
    shortResult: "BERT achieved 81% accuracy; research published in IJESTY (2023).",
    result:
      "The BERT model achieved 81% accuracy on the test data. The research was published in the International Journal of Engineering, Science and Information Technology (IJESTY), Volume 3, Number 3 (2023). The documented classification report indicates different precision levels across negative, neutral, and positive sentiment classes.",
    images: [
      "cover.png",
      "Clasification Report.png",
      "hasil data test fix.png",
      "hasil fix.png",
      "image.png",
      "proporsi fix.png",
      "training history fix.png",
    ],
    sections: [
      {
        heading: "Research Background & Objectives",
        content:
          "This research applies BERT to classify Indonesian-language user reviews of Honkai: Star Rail on Google Play Store. The study focuses on identifying negative, neutral, and positive sentiment in application reviews.",
      },
      {
        heading: "Research Workflow",
        content:
          "The research workflow includes data collection, dataset labeling, text preprocessing, dataset splitting, BERT model training, and evaluation.",
      },
      {
        heading: "Model Evaluation",
        content:
          "The BERT model achieved 81% accuracy on the test data. The classification report documents class-level precision results, with stronger precision for positive sentiment than for neutral sentiment.",
      },
      {
        heading: "Publication",
        content:
          "The undergraduate research was published in the International Journal of Engineering, Science and Information Technology (IJESTY), Volume 3, Number 3, 2023.",
      },
    ],
  },
  {
    slug: "pju-monitoring-dashboard",
    n: "15",
    category: "WEB DEVELOPMENT · GEOSPATIAL DATA",
    title: "Web-Based PJU Monitoring Dashboard",
    description:
      "Developed a web-based monitoring information system for the Department of Transportation (Dishub) of Bekasi Regency to manage and visualize Public Street Lighting (PJU) data. The system includes lamp distribution, installation status, regional coverage, interactive maps, administrative CRUD, spreadsheet import, and PDF/Excel export.",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST API",
      "Leaflet.js",
    ],
    shortResult: "PJU asset monitoring dashboard with interactive maps and data management.",
    result:
      "Delivered a web-based PJU monitoring and management system for Dishub Kabupaten Bekasi. The documented features include KPI summaries, distribution visualizations, geospatial mapping with Leaflet, administrative CRUD, CSV/Excel import, PDF/Excel export, and filtering by region and year.",
    images: [
      "PJU-1.png",
      "PJU-2.png",
      "PJU-3.png",
      "PJU-4.png",
    ],
    sections: [
      {
        heading: "Project Background & Objectives",
        content:
          "The system was developed to help Dishub Kabupaten Bekasi manage and monitor Public Street Lighting (PJU) assets through a centralized web-based interface.",
      },
      {
        heading: "Dashboard & Geospatial Visualization",
        content:
          "The dashboard presents summary indicators and geographic visualizations to support monitoring of PJU assets.",
        bullets: [
          "KPI summaries for PJU points and installation status.",
          "Visualizations of lamp and ornament distribution.",
          "Interactive map displaying PJU locations with Leaflet.",
          "Filtering and search by administrative region and year.",
        ],
      },
      {
        heading: "Data Management & Reporting",
        content:
          "The administrative interface supports PJU data management and reporting workflows.",
        bullets: [
          "Create, read, update, and delete PJU records.",
          "Import records from CSV and Excel files.",
          "Export reports to PDF and Excel.",
        ],
      },
      {
        heading: "Technology & Implementation",
        content:
          "The frontend uses HTML, CSS, and JavaScript. The backend uses Node.js and Express.js with a REST API, MySQL for data storage, and Leaflet.js for geospatial visualization.",
      },
      {
        heading: "Project Outcome",
        content:
          "The resulting application centralizes PJU asset monitoring, data management, geographic visualization, and reporting for Dishub Kabupaten Bekasi.",
      },
    ],
  }
];
