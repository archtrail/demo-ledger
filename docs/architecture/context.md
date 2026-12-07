# Ledger context

```mermaid
flowchart LR
    payments[Payments]
    events[[Order Events]]
    subgraph ledger [Ledger]
        api[Ledger API]
        db[(Ledger DB)]
    end
    reports[Finance Reports]

    payments -->|posts entries| api
    events -->|order placed| api
    api -->|double-entry records in| db
    reports -->|reads| db
```
