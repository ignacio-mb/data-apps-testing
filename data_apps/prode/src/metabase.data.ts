export default {
  schemaVersion: 2,
  generatedAt: "2026-06-17T13:41:21.323191800Z",
  metabase: {
    instanceUrl: "http://localhost:3000"
  },
  questions: {
    // Generated key: allMatches
    allMatches: {
      kind: "question",
      id: 103,
      name: "All Matches",
      display: "table",
      columns: [
        // Display name: match_id
        // Base type: type/Integer
        {
          name: "match_id",
          jsType: "number"
        },
        // Display name: match_number
        // Base type: type/Integer
        // Semantic type: type/Quantity
        {
          name: "match_number",
          jsType: "number"
        },
        // Display name: stage
        // Base type: type/Text
        {
          name: "stage",
          jsType: "string"
        },
        // Display name: stage_order
        // Base type: type/Integer
        {
          name: "stage_order",
          jsType: "number"
        },
        // Display name: group_letter
        // Base type: type/Text
        {
          name: "group_letter",
          jsType: "string"
        },
        // Display name: kickoff_at
        // Base type: type/DateTimeWithLocalTZ
        {
          name: "kickoff_at",
          jsType: "Date"
        },
        // Display name: home_name
        // Base type: type/Text
        {
          name: "home_name",
          jsType: "string"
        },
        // Display name: home_flag
        // Base type: type/Text
        {
          name: "home_flag",
          jsType: "string"
        },
        // Display name: away_name
        // Base type: type/Text
        {
          name: "away_name",
          jsType: "string"
        },
        // Display name: away_flag
        // Base type: type/Text
        {
          name: "away_flag",
          jsType: "string"
        },
        // Display name: status
        // Base type: type/Text
        // Semantic type: type/Category
        {
          name: "status",
          jsType: "string"
        },
        // Display name: home_score
        // Base type: type/Integer
        // Semantic type: type/Score
        {
          name: "home_score",
          jsType: "number"
        },
        // Display name: away_score
        // Base type: type/Integer
        // Semantic type: type/Score
        {
          name: "away_score",
          jsType: "number"
        },
        // Display name: is_finished
        // Base type: type/Boolean
        {
          name: "is_finished",
          jsType: "boolean"
        },
        // Display name: is_open
        // Base type: type/Boolean
        {
          name: "is_open",
          jsType: "boolean"
        }
      ]
    },
    // Generated key: allPredictions
    allPredictions: {
      kind: "question",
      id: 98,
      name: "All Predictions",
      display: "table",
      columns: [
        // Display name: prediction_id
        // Base type: type/Integer
        {
          name: "prediction_id",
          jsType: "number"
        },
        // Display name: user_id
        // Base type: type/Integer
        {
          name: "user_id",
          jsType: "number"
        },
        // Display name: user_name
        // Base type: type/Text
        {
          name: "user_name",
          jsType: "string"
        },
        // Display name: match_id
        // Base type: type/Integer
        {
          name: "match_id",
          jsType: "number"
        },
        // Display name: home_goals
        // Base type: type/Integer
        {
          name: "home_goals",
          jsType: "number"
        },
        // Display name: away_goals
        // Base type: type/Integer
        {
          name: "away_goals",
          jsType: "number"
        }
      ]
    },
    // Generated key: leaderboard
    leaderboard: {
      kind: "question",
      id: 94,
      name: "Leaderboard",
      display: "table",
      columns: [
        // Display name: rank
        // Base type: type/BigInteger
        {
          name: "rank",
          jsType: "number"
        },
        // Display name: user_id
        // Base type: type/Integer
        {
          name: "user_id",
          jsType: "number"
        },
        // Display name: user_name
        // Base type: type/Text
        {
          name: "user_name",
          jsType: "string"
        },
        // Display name: total_points
        // Base type: type/BigInteger
        {
          name: "total_points",
          jsType: "number"
        },
        // Display name: exact_hits
        // Base type: type/BigInteger
        {
          name: "exact_hits",
          jsType: "number"
        },
        // Display name: correct_outcomes
        // Base type: type/BigInteger
        {
          name: "correct_outcomes",
          jsType: "number"
        },
        // Display name: predictions_scored
        // Base type: type/BigInteger
        // Semantic type: type/Score
        {
          name: "predictions_scored",
          jsType: "number"
        },
        // Display name: predictions_made
        // Base type: type/BigInteger
        {
          name: "predictions_made",
          jsType: "number"
        },
        // Display name: outcome_accuracy_pct
        // Base type: type/Decimal
        {
          name: "outcome_accuracy_pct",
          jsType: "number"
        }
      ]
    },
    // Generated key: matchResults
    matchResults: {
      kind: "question",
      id: 96,
      name: "Match Results",
      display: "table",
      columns: [
        // Display name: stage
        // Base type: type/Text
        {
          name: "stage",
          jsType: "string"
        },
        // Display name: stage_order
        // Base type: type/Integer
        {
          name: "stage_order",
          jsType: "number"
        },
        // Display name: kickoff_at
        // Base type: type/DateTimeWithLocalTZ
        {
          name: "kickoff_at",
          jsType: "Date"
        },
        // Display name: group_letter
        // Base type: type/Text
        {
          name: "group_letter",
          jsType: "string"
        },
        // Display name: home_name
        // Base type: type/Text
        {
          name: "home_name",
          jsType: "string"
        },
        // Display name: home_flag
        // Base type: type/Text
        {
          name: "home_flag",
          jsType: "string"
        },
        // Display name: home_score
        // Base type: type/Integer
        // Semantic type: type/Score
        {
          name: "home_score",
          jsType: "number"
        },
        // Display name: away_score
        // Base type: type/Integer
        // Semantic type: type/Score
        {
          name: "away_score",
          jsType: "number"
        },
        // Display name: away_name
        // Base type: type/Text
        {
          name: "away_name",
          jsType: "string"
        },
        // Display name: away_flag
        // Base type: type/Text
        {
          name: "away_flag",
          jsType: "string"
        },
        // Display name: result_outcome
        // Base type: type/Text
        {
          name: "result_outcome",
          jsType: "string"
        }
      ]
    },
    // Generated key: players
    players: {
      kind: "question",
      id: 99,
      name: "Players",
      display: "table",
      columns: [
        // Display name: user_id
        // Base type: type/Integer
        {
          name: "user_id",
          jsType: "number"
        },
        // Display name: user_name
        // Base type: type/Text
        {
          name: "user_name",
          jsType: "string"
        }
      ]
    },
    // Generated key: pointsByStage
    pointsByStage: {
      kind: "question",
      id: 95,
      name: "Points By Stage",
      display: "bar",
      columns: [
        // Display name: user_name
        // Base type: type/Text
        {
          name: "user_name",
          jsType: "string"
        },
        // Display name: stage
        // Base type: type/Text
        {
          name: "stage",
          jsType: "string"
        },
        // Display name: stage_order
        // Base type: type/Integer
        {
          name: "stage_order",
          jsType: "number"
        },
        // Display name: stage_points
        // Base type: type/BigInteger
        {
          name: "stage_points",
          jsType: "number"
        },
        // Display name: predictions
        // Base type: type/BigInteger
        {
          name: "predictions",
          jsType: "number"
        }
      ]
    },
    // Generated key: settings
    settings: {
      kind: "question",
      id: 102,
      name: "Settings",
      display: "table",
      columns: [
        // Display name: id
        // Base type: type/Integer
        // Semantic type: type/PK
        {
          name: "id",
          jsType: "number"
        },
        // Display name: exact_points
        // Base type: type/Integer
        {
          name: "exact_points",
          jsType: "number"
        },
        // Display name: outcome_points
        // Base type: type/Integer
        {
          name: "outcome_points",
          jsType: "number"
        },
        // Display name: wrong_points
        // Base type: type/Integer
        {
          name: "wrong_points",
          jsType: "number"
        },
        // Display name: predictions_hidden_until_kickoff
        // Base type: type/Boolean
        {
          name: "predictions_hidden_until_kickoff",
          jsType: "boolean"
        }
      ]
    },
    // Generated key: upcomingMatches
    upcomingMatches: {
      kind: "question",
      id: 97,
      name: "Upcoming Matches",
      display: "table",
      columns: [
        // Display name: match_id
        // Base type: type/Integer
        {
          name: "match_id",
          jsType: "number"
        },
        // Display name: stage
        // Base type: type/Text
        {
          name: "stage",
          jsType: "string"
        },
        // Display name: stage_order
        // Base type: type/Integer
        {
          name: "stage_order",
          jsType: "number"
        },
        // Display name: group_letter
        // Base type: type/Text
        {
          name: "group_letter",
          jsType: "string"
        },
        // Display name: kickoff_at
        // Base type: type/DateTimeWithLocalTZ
        {
          name: "kickoff_at",
          jsType: "Date"
        },
        // Display name: venue
        // Base type: type/Text
        {
          name: "venue",
          jsType: "string"
        },
        // Display name: home_name
        // Base type: type/Text
        {
          name: "home_name",
          jsType: "string"
        },
        // Display name: home_flag
        // Base type: type/Text
        {
          name: "home_flag",
          jsType: "string"
        },
        // Display name: away_name
        // Base type: type/Text
        {
          name: "away_name",
          jsType: "string"
        },
        // Display name: away_flag
        // Base type: type/Text
        {
          name: "away_flag",
          jsType: "string"
        }
      ]
    }
  },
  models: {
    appSettings: {
      kind: "model",
      key: "appSettings",
      id: 104,
      name: "App Settings",
      columns: [
        // Display name: ID
        // Base type: type/Integer
        // Semantic type: type/PK
        {
          name: "id",
          jsType: "number"
        },
        // Display name: Exact Points
        // Base type: type/Integer
        {
          name: "exact_points",
          jsType: "number"
        },
        // Display name: Outcome Points
        // Base type: type/Integer
        {
          name: "outcome_points",
          jsType: "number"
        },
        // Display name: Wrong Points
        // Base type: type/Integer
        {
          name: "wrong_points",
          jsType: "number"
        },
        // Display name: Predictions Hidden Until Kickoff
        // Base type: type/Boolean
        {
          name: "predictions_hidden_until_kickoff",
          jsType: "boolean"
        },
        // Display name: Updated At
        // Base type: type/DateTimeWithLocalTZ
        // Semantic type: type/UpdatedTimestamp
        {
          name: "updated_at",
          jsType: "Date"
        }
      ],
      display: "table",
      actions: {
        updateScoring: {
          kind: "action",
          key: "updateScoring",
          id: 5,
          name: "Update Scoring",
          type: "query",
          parameters: [
            {
              slug: "exact_points",
              displayName: "exact_points",
              jsType: "number"
            },
            {
              slug: "outcome_points",
              displayName: "outcome_points",
              jsType: "number"
            },
            {
              slug: "wrong_points",
              displayName: "wrong_points",
              jsType: "number"
            }
          ],
          entityId: "bisHs16_oM-ZFMSDs1njG"
        }
      }
    },
    predictions: {
      kind: "model",
      key: "predictions",
      id: 100,
      name: "Predictions",
      columns: [
        // Display name: ID
        // Base type: type/Integer
        // Semantic type: type/PK
        {
          name: "id",
          jsType: "number"
        },
        // Display name: User ID
        // Base type: type/Integer
        // Semantic type: type/FK
        {
          name: "user_id",
          jsType: "number"
        },
        // Display name: Match ID
        // Base type: type/Integer
        // Semantic type: type/FK
        {
          name: "match_id",
          jsType: "number"
        },
        // Display name: Home Goals
        // Base type: type/Integer
        {
          name: "home_goals",
          jsType: "number"
        },
        // Display name: Away Goals
        // Base type: type/Integer
        {
          name: "away_goals",
          jsType: "number"
        },
        // Display name: Points
        // Base type: type/Integer
        {
          name: "points",
          jsType: "number"
        },
        // Display name: Created At
        // Base type: type/DateTimeWithLocalTZ
        // Semantic type: type/CreationTimestamp
        {
          name: "created_at",
          jsType: "Date"
        },
        // Display name: Updated At
        // Base type: type/DateTimeWithLocalTZ
        // Semantic type: type/UpdatedTimestamp
        {
          name: "updated_at",
          jsType: "Date"
        }
      ],
      display: "table",
      actions: {
        createPrediction: {
          kind: "action",
          key: "createPrediction",
          id: 1,
          name: "Create Prediction",
          type: "implicit",
          parameters: [
            {
              slug: "user_id",
              displayName: "User ID",
              jsType: "number",
              required: true
            },
            {
              slug: "match_id",
              displayName: "Match ID",
              jsType: "number",
              required: true
            },
            {
              slug: "home_goals",
              displayName: "Home Goals",
              jsType: "number",
              required: true
            },
            {
              slug: "away_goals",
              displayName: "Away Goals",
              jsType: "number",
              required: true
            },
            {
              slug: "points",
              displayName: "Points",
              jsType: "number"
            },
            {
              slug: "created_at",
              displayName: "Created At",
              jsType: "Date"
            },
            {
              slug: "updated_at",
              displayName: "Updated At",
              jsType: "Date"
            }
          ],
          entityId: "iTbnq2R2QMYlXldQ7qMVc",
          implicitKind: "row/create"
        },
        deletePrediction: {
          kind: "action",
          key: "deletePrediction",
          id: 3,
          name: "Delete Prediction",
          type: "implicit",
          parameters: [
            {
              slug: "id",
              displayName: "ID",
              jsType: "number",
              required: true
            }
          ],
          entityId: "MkphnJIBxHjqOtdE6sPYq",
          implicitKind: "row/delete"
        },
        updatePrediction: {
          kind: "action",
          key: "updatePrediction",
          id: 2,
          name: "Update Prediction",
          type: "implicit",
          parameters: [
            {
              slug: "id",
              displayName: "ID",
              jsType: "number",
              required: true
            },
            {
              slug: "user_id",
              displayName: "User ID",
              jsType: "number",
              required: true
            },
            {
              slug: "match_id",
              displayName: "Match ID",
              jsType: "number",
              required: true
            },
            {
              slug: "home_goals",
              displayName: "Home Goals",
              jsType: "number",
              required: true
            },
            {
              slug: "away_goals",
              displayName: "Away Goals",
              jsType: "number",
              required: true
            },
            {
              slug: "points",
              displayName: "Points",
              jsType: "number"
            },
            {
              slug: "created_at",
              displayName: "Created At",
              jsType: "Date"
            },
            {
              slug: "updated_at",
              displayName: "Updated At",
              jsType: "Date"
            }
          ],
          entityId: "8Hh8dOZuUq_ThAH73hRfv",
          implicitKind: "row/update"
        },
        upsertPrediction: {
          kind: "action",
          key: "upsertPrediction",
          id: 4,
          name: "Upsert Prediction",
          type: "query",
          parameters: [
            {
              slug: "user_id",
              displayName: "user_id",
              jsType: "number"
            },
            {
              slug: "match_id",
              displayName: "match_id",
              jsType: "number"
            },
            {
              slug: "home_goals",
              displayName: "home_goals",
              jsType: "number"
            },
            {
              slug: "away_goals",
              displayName: "away_goals",
              jsType: "number"
            }
          ],
          entityId: "yYPVG4OLrabmJTKvoiz71"
        }
      }
    }
  },
  tables: { },
  metrics: { }
} as const;
