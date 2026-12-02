# Dataform Custom Reports Template

This repository is a Dataform template designed to help you quickly set up a new project for creating custom reports and intermediate views in Google Cloud BigQuery. It provides a standardized structure and a starting point for your SQLX files, ensuring consistency with EDP standards.

## Overview

The primary goal is to streamline the setup process for new custom dataform for a client.

## Getting Started

Follow these steps to use this template and set up your new Dataform project.

### 1. Create a New Repository

Use this template to create a new repository in GitHub.

1.  Name your new repository according to the following convention:
    `res-repo-reg-edp-edw-dfrm-gold-<project>-<account>`

    Replace `<project>` and `<account>` with your specific project and account identifiers.

### 2. Configure Your Dataform Project

After cloning your new repository, you need to configure your Dataform project. The template relies on variables defined in `dataform.json`.

1.  **Open `workflow_settings.yaml`**: This is the main configuration file for Dataform project.
   2.  **Add Dataset Variables**: Update the `dataset_id`. This is used by the SQLX template to construct the correct BigQuery dataset names for different environments.

       ```yaml
       defaultProject: rsr-bi-group-dev-c874
       defaultLocation: europe-west1
       defaultDataset: dataform_<region>
       defaultAssertionDataset: dataform_assertions
       dataformCoreVersion: 3.0.0
       vars:
         dataset_id: "" # Dataset ID
       ```

### 3. Create Your SQLX Files

This template provides a standardized way to create table for custom reports.

1.  **Create a new SQLX file**:
    *   For gold tables, create the file in the `definitions/gold/` directory (e.g., `definitions/gold/my_final_report.sqlx`).
    *   For intermediate tables, create the file in the `definitions/intrmed/` directory (e.g., `definitions/intrmed/my_intermediate_view.sqlx`).

2.  **Copy the template content**: Copy the entire content from `custom_report.sqlx` into your newly created file.

### 4. Update Your New SQLX File

Modify the copied content to define your specific report or view.

1.  **Update the `config` block**: Fill in the metadata for your new operation.
    *   `name`: A unique name for this report/operation.
    *   `description`: A brief summary of what the report does.
    *   `tags`: Add relevant tags. `interm_cstm` and `gold_cstm` are the default tags to run all the respective reports. 
    *   `dependencies`: List any Dataform tables this operation depends on.

    ```js
    config {
      type: "operations",
      name: "my_custom_report_interm",
      description: "Creates an intermediate table for my custom report.",
      tags: ["interm_cstm", "req_cstm"],
      dependencies: ["some_source_table"]
    }
    ```

2.  **Add your query to `query_sql`**: Place your transformation logic inside the `SET query_sql` block. Ensure your query follows EDP naming conventions and standards.

3.  **Update the output table name**: In the final `EXECUTE IMMEDIATE` block, change `<table_name>` to the desired name for your output table.


After completing these steps, you can run the Dataform workflow. Dataform will execute your operation and create the specified table in the correct BigQuery dataset based on the environment.
