---
title: Vendor Dashboard & Service Creation
status: in_progress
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
- [ ] Create vendor dashboard layout with sidebar navigation (My Services, Create Service, Analytics, Settings)
- [ ] Create service creation form with category selection dropdown
- [ ] Build dynamic form fields based on selected category template (flights: seats, dates, route | Umrah: duration, inclusions, dates)
- [ ] Add inventory management interface (total inventory, remaining, sold)
- [ ] Create services list page showing vendor's own services with edit/delete actions
- [ ] Add service status toggle (active/inactive/pending approval)
- [ ] Show approval status badge and admin feedback