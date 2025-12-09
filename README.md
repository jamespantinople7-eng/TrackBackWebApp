GROUP MEMBERS: 
            CAMARILLO. JOSHUA
            MAGALLONES. VINCE
            MAMITES, ASHLY
            MEGUIZO, CHARLES KEVIN
            MORATAS, EDRYL
            PANTINOPLE, JAMES




# TrackBack Web Application

## 📌 Overview

TrackBack is a web-based Lost and Found Management System that allows users to **report lost items**, **claim found items**, and enables the **admin** to manage all submissions. 


## 🚀 How to Navigate the System

### 1. **Homepage**

* Displays the main navigation links.
* Users can choose to:

  * Report Lost Item
  * Report Found Item
  * Claim Item
  * Login as Admin

---

## 📝 USER FLOW

### 2. **Report Lost Item**

**Steps:**

1. Click **"Report Lost"** on the homepage.
2. Fill out the form:

   * Full Name
   * Contact Number
   * Item Name
   * Item Description
   * Last Known Location
   * Date Lost
   * Upload Image (optional)
3. Click **Submit**.
4. System saves the report and displays a confirmation message.

**Example Input:**

* Full Name: *James Pantinople*
* Contact Number: *09123456789*
* Item Name: *Black Wallet*
* Description: *Has school ID, ATM cards*
* Last Location: *Library, 2nd floor*
* Date Lost: *December 10, 2025*

---

### 3. **Report Found Item**

**Steps:**

1. Click **"Report Found"**.
2. Fill out the form:

   * Finder Name
   * Contact Number
   * Item Name
   * Description
   * Where It Was Found
   * Date Found
   * Upload Image (optional)
3. Click **Submit**.
4. System saves the report and lists the item under "Found Items".

**Example Input:**

* Finder Name: *John Cruz*
* Contact Number: *09876543211*
* Item Name: *Black Wallet*
* Description: *Contains school ID*
* Found At: *Library table, 2nd floor*
* Date Found: *December 10, 2025*

---

### 4. **Claim Item**

**Steps:**

1. Click **"Claim Item"**.
2. Browse the list of found items.
3. Click **"Claim"** on the item you believe is yours.
4. Fill out the verification form:

   * Full Name
   * Contact Number
   * Proof of Ownership (describe item details)
5. Click **Submit**.
6. Wait for admin approval.

**Example Input:**

* Full Name: *James Pantinople*
* Contact Number: *09123456789*
* Proof: *Wallet contains my school ID and BPI ATM card with my name*

---

## 🛠️ ADMIN FLOW

### 5. **Admin Login**

**Steps:**

1. Click **"Admin Login"**.
2. Enter authorized credentials.

**Example Credentials:**

* Username: `admin`
* Password: `admin123`

---

### 6. **Admin Dashboard**

The admin can see:

* All Lost Reports
* All Found Reports
* All Claim Requests

Admin can:

* Approve/Reject claims
* Match lost and found items
* Mark items as "Returned"

---

## 🔄 FULL TRANSACTION EXAMPLE

This shows a complete flow from reporting lost → found → claiming.

### 🔹 Step 1: User reports a lost Black Wallet.

### 🔹 Step 2: Someone finds a Black Wallet and reports it.

### 🔹 Step 3: System lists the item under "Found Items".

### 🔹 Step 4: Owner submits a claim request.

### 🔹 Step 5: Admin compares:

* Lost report details
* Found report details
* Claim proof

### 🔹 Step 6: Admin approves the claim.

### 🔹 Step 7: System marks item as **"Claim Approved"**.

---

## 📂 File Structure (Optional Sample)

* `/dashboard.html` – Homepage
* `/ReportLostItem.html` – Lost report form
* `/ReportFoundItem.html` – Found report form
* `/ClaimAnItem.html` – Claim page
* `/Admin/` – Admin dashboard folder
