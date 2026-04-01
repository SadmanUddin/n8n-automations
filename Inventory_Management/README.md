# Inventory Management Automation (n8n)

This workflow automatically monitors inventory levels from Google Sheets and sends Slack alerts when stock is low.

## Overview

The automation runs on a schedule, checks inventory data, detects items below minimum stock, and sends notifications to Slack for quick action.

## Features

- Scheduled inventory monitoring
- Google Sheets integration
- Low stock detection
- Slack notifications
- Multiple item alert support
- Supplier and reorder information included

## Workflow

Schedule Trigger → Google Sheets → Low Stock Check → Split Items → Slack Alert

## Google Sheet Structure

| item_name | current_stock | minimum_stock | reorder_quantity | unit | expiry_date | supplier | last_updated |
|-----------|---------------|---------------|------------------|------|-------------|----------|--------------|

## Example Alert

🚨 Low Stock Alert

Item: Chicken
Current: 8 kg
Minimum: 15

Reorder: 20
Supplier: Fresh Supplier

## Use Cases

- Restaurant inventory monitoring
- Small business stock tracking
- Warehouse alerts
- Kitchen inventory automation

## Requirements

- n8n
- Google Sheets
- Slack Workspace

## Status

Working and tested