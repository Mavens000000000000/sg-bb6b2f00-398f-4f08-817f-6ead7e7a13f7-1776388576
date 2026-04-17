---
title: Vendor Dashboard & Service Creation
status: done
priority: high
type: feature
tags: [vendor, services, inventory]
created_by: agent
created_at: 2026-04-17T00:52:44Z
position: 2
---

## Notes
Vendors need a clean dashboard to create and manage their services. Services follow structured templates per category. Vendors can set title, price, inventory, dates, and category-specific details. All services display under MavensFLY brand on frontend (vendor identity hidden).

## Checklist
- [x] Create vendor dashboard layout with sidebar navigation (My Services, Create Service, Analytics, Settings)
- [x] Create service creation form with category selection dropdown
- [x] Build dynamic form fields based on selected category template (flights: seats, dates, route | Umrah: duration, inclusions, dates)
- [x] Add inventory management interface (total inventory, remaining, sold)
- [x] Create services list page showing vendor's own services with edit/delete actions
- [x] Add service status toggle (active/inactive/pending approval)
- [x] Show approval status badge and admin feedback