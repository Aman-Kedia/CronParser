# CronParser

A lightweight Node.js utility that parses a cron expression and prints the fully expanded schedule fields.

---

## Overview

This project provides a simple JavaScript-based cron expression parser.  
Given a standard cron expression, the script expands each field (minutes, hours, day of month, month, day of week) and outputs all evaluated values in a readable format.

---

## Requirements

- **Node.js** (v14 or above)  
- **npm** (comes bundled with Node)

---

##  How to Run

Run the script by passing the entire cron expression as a single string:

```bash
node index.js "*/15 0 1,15 * 1-5 /usr/bin/find"