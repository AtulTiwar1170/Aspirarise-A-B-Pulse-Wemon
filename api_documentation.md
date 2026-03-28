# API Documentation - Aspirarise A/B Platform

This document provides a comprehensive list of all API endpoints available on the platform, their methods, and their functional roles.

## 1. Authentication (`/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Authenticate user and get JWT | No |
| PUT | `/auth/profile` | Update user profile and preferences | Yes |
| POST | `/auth/forgot-password` | Generate password reset token | No |
| POST | `/auth/reset-password/:token` | Reset password with token | No |

## 2. Projects (`/projects`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/projects` | List all projects for the user | Yes |
| POST | `/projects` | Create a new project | Yes |
| PUT | `/projects/:id` | Update project details | Yes |
| DELETE | `/projects/:id` | Delete a project | Yes |
| POST | `/projects/:id/rotate-key` | Regenerate project API key | Yes |

## 3. Feature Flags (`/flags`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/flags` | List all flags for the active project | Yes |
| POST | `/flags` | Create a new feature flag | Yes |
| POST | `/flags/evaluate` | Evaluate a flag (SDK Endpoint) | No (Key based) |
| PUT | `/flags/:id` | Update flag configuration | Yes |
| DELETE | `/flags/:id` | Delete a flag | Yes |
| PATCH | `/flags/:id/toggle` | Quickly toggle flag status (Active/Paused) | Yes |

## 4. Analytics (`/analytics`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/analytics/track` | Track a custom event (SDK) | No (Key based) |
| POST | `/analytics/heatmap` | Store heatmap interaction data | No |
| GET | `/analytics/heatmap` | Retrieve heatmap data for a page | Yes |
| POST | `/analytics/record` | Store session recording chunks | No |
| GET | `/analytics/stats` | Get dashboard summary stats | Yes |
| GET | `/analytics/activity` | Get recent project activity logs | Yes |
| GET | `/analytics/session/all` | List all recorded user sessions | Yes |
| GET | `/analytics/session/:sessionId` | Get details for a specific journey | Yes |
| GET | `/analytics/export` | Generate analytical report export | Yes |

## 5. Monitoring (`/monitoring`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/monitoring` | Create a new monitor target | Yes |
| GET | `/monitoring/:projectId` | List all monitors for a project | Yes |
| GET | `/monitoring/logs/global/:projectId` | Get aggregated logs for all monitors | Yes |
| GET | `/monitoring/logs/:monitorId` | Get logs for a specific monitor | Yes |
| PUT | `/monitoring/:id/status` | Manually update monitor status | Yes |
| POST | `/monitoring/:id/check` | Trigger an immediate health check | Yes |
| PUT | `/monitoring/:id` | Update monitor configuration | Yes |
| DELETE | `/monitoring/:id` | Delete a monitor | Yes |

## 6. AI & Insights (`/ai`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/ai/suggest-variants` | Get AI-generated flag variants | Yes |
| GET | `/ai/analyze-journey/:sessionId` | Get AI analysis of a user journey | Yes |

## 7. Experiments (`/experiments`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/experiments` | Create a new A/B experiment | Yes |
| GET | `/experiments/:id/report` | Get detailed experiment report | Yes |
| POST | `/experiments/:id/conclude` | Conclude and pick a winner | Yes |

## 8. Notifications (`/notifications`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/notifications` | List user notifications | Yes |
| PUT | `/notifications/:id` | Mark notification as read | Yes |

## 9. Billing (`/billing`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/billing/create-order` | Initiate a subscription payment | Yes |
| POST | `/billing/verify` | Verify payment status | Yes |

## 10. Contact & Support (`/contact`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/contact` | Submit a support contact form | No |

## 11. Public & Docs (`/public`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/public/privacy` | Get Privacy Policy | No |
| GET | `/public/terms` | Get Terms of Service | No |
| GET | `/public/docs` | Get platform documentation | No |

## 12. SDK Delivery (`/sdk`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/sdk` | Serve the auto-configuring SDK JS | No |
| GET | `/api/sdk` | Alias for SDK delivery | No |
