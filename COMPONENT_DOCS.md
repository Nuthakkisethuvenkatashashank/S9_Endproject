# 📚 COMPONENT DOCUMENTATION

## Overview
This document provides detailed information about each component and page in the Appointment Booking System.

---

## 🧩 COMPONENTS

### 1️⃣ Navbar.jsx
**Location**: `src/components/Navbar.jsx`
**Purpose**: Navigation bar displayed on all pages

#### Features:
- Sticky positioning (top-0, z-50)
- Logo/Brand name
- Navigation links (Home, Book Now, My Appointments)
- Dark mode toggle button
- Responsive (hides links on mobile)

#### Props: None

#### State:
- Uses `useBooking()` hook for `darkMode` state

#### Key Methods:
- `toggleDarkMode()` - Toggle dark/light theme

#### Usage:
```jsx
<Navbar />
```

#### Styling:
- Gradient background (primary color)
- Sticky white text
- Responsive layout

---

### 2️⃣ StepIndicator.jsx
**Location**: `src/components/StepIndicator.jsx`
**Purpose**: Shows progress through booking steps

#### Props:
```typescript
{
  currentStep: number,    // Current step (1, 2, 3, 4)
  totalSteps: number      // Total steps (default: 3)
}
```

#### Features:
- Visual step circles
- Completion checkmarks
- Connector lines between steps
- Animated progress bar
- Step labels

#### Styling:
- Completed steps: Green checkmark
- Current step: Blue with pulse animation
- Future steps: Gray
- Connector lines animate on completion

#### Usage:
```jsx
<StepIndicator currentStep={1} totalSteps={3} />
```

---

### 3️⃣ ServiceSelector.jsx
**Location**: `src/components/ServiceSelector.jsx`
**Purpose**: Step 1 of booking - Select service

#### Props:
```typescript
{
  onNext: function        // Callback when user clicks "Continue"
}
```

#### State:
- `services` - Array of available services
- `loading` - Loading state
- `error` - Error message

#### Context Usage:
- `bookingData` - Current booking data
- `updateBookingData` - Update service selection

#### Features:
- Grid layout of service cards
- Service details (name, duration, price)
- Selection indicator
- Disabled "Continue" if no service selected
- Loading spinner while fetching

#### API Call:
```javascript
api.getServices() // Returns array of services
```

#### Service Object:
```javascript
{
  id: number,
  name: string,
  duration: string,
  price: string
}
```

#### Usage:
```jsx
<ServiceSelector onNext={handleNext} />
```

---

### 4️⃣ DateTimePicker.jsx
**Location**: `src/components/DateTimePicker.jsx`
**Purpose**: Step 2 of booking - Select date and time

#### Props:
```typescript
{
  onNext: function,       // Continue callback
  onPrev: function        // Previous callback
}
```

#### State:
- `timeSlots` - Available time slots for selected date
- `loading` - Loading time slots
- `error` - Error message

#### Calendar Constraints:
- Minimum date: Today
- Maximum date: 60 days from today

#### Features:
- Native HTML5 date picker
- Date range validation
- Time slots grid (3 columns)
- Selected date/time display
- Loading spinner for time slots

#### API Call:
```javascript
api.getTimeSlots(date) // Returns time slots for date
```

#### Usage:
```jsx
<DateTimePicker onNext={handleNext} onPrev={handlePrev} />
```

---

### 5️⃣ UserForm.jsx
**Location**: `src/components/UserForm.jsx`
**Purpose**: Step 3 of booking - Enter user details

#### Props:
```typescript
{
  onNext: function,       // Continue callback
  onPrev: function        // Previous callback
}
```

#### Form Fields:
| Field | Type | Required | Rules |
|-------|------|----------|-------|
| Name | Text | Yes | 2+ characters |
| Email | Email | Yes | Valid email format |
| Phone | Tel | Yes | 10 digits only |
| Notes | Textarea | No | Any length |

#### Validation:
```javascript
// Name validation
if (!name.trim() || name.trim().length < 2)
  error: "Name must be at least 2 characters"

// Email validation
if (!emailRegex.test(email))
  error: "Please enter valid email"

// Phone validation
if (!phoneRegex.test(phone.replace(/\D/g, '')))
  error: "Please enter 10-digit phone"
```

#### Features:
- Real-time validation
- Error messages on each field
- Phone number auto-formatting
- Booking summary preview
- Form submission handler

#### Context Usage:
- `bookingData` - Form data
- `updateBookingData` - Update form fields

#### Usage:
```jsx
<UserForm onNext={handleNext} onPrev={handlePrev} />
```

---

### 6️⃣ AppointmentCard.jsx
**Location**: `src/components/AppointmentCard.jsx`
**Purpose**: Display individual appointment in a card

#### Props:
```typescript
{
  appointment: {
    id: number,
    service: string,
    date: string,           // YYYY-MM-DD format
    time: string,           // HH:MM format
    name: string,
    email: string,
    phone: string,
    notes: string,
    status: string
  }
}
```

#### Features:
- Service name & ID
- Formatted date & time
- Contact information
- Status badge
- Notes section (if available)
- Edit & Delete buttons

#### Actions:
- **Edit**: Placeholder for editing
- **Delete**: Remove appointment with confirmation

#### Context Usage:
- `deleteAppointment(id)` - Remove appointment

#### Styling:
- Hover effects
- Conditional styling for status
- Shadow effects
- Responsive grid

#### Usage:
```jsx
<AppointmentCard appointment={appointmentObj} />
```

---

## 📄 PAGES

### 1️⃣ Home.jsx
**Location**: `src/pages/Home.jsx`
**Route**: `/`
**Purpose**: Landing page

#### Sections:
1. **Hero Section**
   - Big headline
   - Subheading
   - CTA button ("Start Booking Now")
   - Gradient background

2. **Features Section**
   - 4 feature cards
   - Icons & descriptions
   - Grid layout

3. **Services Section**
   - 5 service cards with gradients
   - Service names with emojis
   - Hover effects

4. **Statistics Section**
   - 500+ Customers
   - 10,000+ Appointments
   - 98% Satisfaction

5. **Call-to-Action Section**
   - Centered message
   - Main CTA button

6. **Footer**
   - Company info
   - Quick links
   - Contact details

#### Features:
- Fully responsive
- Colorful gradient backgrounds
- Smooth animations
- Hover effects on cards
- Navigation to booking page

#### No Props Required

---

### 2️⃣ Booking.jsx
**Location**: `src/pages/Booking.jsx`
**Route**: `/book`
**Purpose**: Multi-step booking workflow container

#### State:
- `currentStep` - Current step (0, 1, or 2)

#### Features:
- Step indicator
- Dynamic component rendering
- Navigation between steps
- Auto-scroll to top on step change
- 3-step workflow

#### Step Flow:
```
Step 0: ServiceSelector
   ↓
Step 1: DateTimePicker
   ↓
Step 2: UserForm
   ↓
Redirect to /confirmation
```

#### Handlers:
- `handleNext()` - Move to next step or confirmation
- `handlePrev()` - Move to previous step

#### Usage:
```jsx
<Route path="/book" element={<Booking />} />
```

---

### 3️⃣ Confirmation.jsx
**Location**: `src/pages/Confirmation.jsx`
**Route**: `/confirmation`
**Purpose**: Review and confirm booking

#### Two States:

**State 1: Review (Before Confirmation)**
- Show all booking details
- Review section with boxes
- Edit and Confirm buttons
- Info messages

**State 2: Success (After Confirmation)**
- Success animation (checkmark)
- Booking reference ID
- Confirmation message
- Summary of booking
- Next action buttons

#### Features:
- Animated booking ID generation
- Summary preview
- Confirmation animation
- Action buttons (View Appointments, Book Another, Home)
- Email confirmation message

#### Context Usage:
- `bookingData` - Display details
- `addAppointment()` - Save confirmation
- `resetBookingData()` - Clear form

#### Data Flow:
```
Fill Form
   ↓
Review Page
   ↓
Click Confirm
   ↓
Save to Context
   ↓
Show Success
```

#### Usage:
```jsx
<Route path="/confirmation" element={<Confirmation />} />
```

---

### 4️⃣ Appointments.jsx
**Location**: `src/pages/Appointments.jsx`
**Route**: `/appointments`
**Purpose**: View and manage all appointments

#### Features:
1. **Header Section**
   - Page title
   - "Book New" button

2. **Statistics Cards**
   - Total appointments count
   - Confirmed count
   - Upcoming count

3. **Filter Section**
   - Filter by status (All, Confirmed, Pending)

4. **Sorting Section**
   - Sort by date (newest first)
   - Sort by name (A-Z)

5. **Appointments List**
   - AppointmentCard components
   - Auto-updates when appointment deleted

6. **Empty State**
   - Message if no appointments
   - CTA to book first appointment

#### Context Usage:
- `appointments` - List of all appointments
- `deleteAppointment()` - Remove appointment

#### Filtering:
```javascript
filter === 'all' ? all appointments : status-filtered
```

#### Sorting:
```javascript
sortBy === 'date' ? sort by date descending : sort by name ascending
```

#### State:
- `loading` - Loading state
- `filter` - Current filter
- `sortBy` - Current sort

#### Usage:
```jsx
<Route path="/appointments" element={<Appointments />} />
```

---

## 🎯 CONTEXT

### BookingContext.jsx
**Location**: `src/context/BookingContext.jsx`
**Purpose**: Global state management for booking

#### Exports:
```javascript
export function BookingProvider({ children })
export function useBooking()
```

#### Initial State:
```javascript
{
  service: '',        // Selected service name
  date: '',          // Selected date (YYYY-MM-DD)
  time: '',          // Selected time (HH:MM)
  name: '',          // User name
  email: '',         // User email
  phone: '',         // User phone (10 digits)
  notes: '',         // Additional notes
}
```

#### Appointments Initial State:
```javascript
[
  {
    id: 1,
    service: 'Doctor Consultation',
    date: '2024-03-10',
    time: '10:00',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '9876543210',
    status: 'Confirmed',
  },
  // ... more appointments
]
```

#### Methods:
| Method | Purpose |
|--------|---------|
| `updateBookingData(field, value)` | Update booking field |
| `resetBookingData()` | Clear all booking data |
| `addAppointment(data)` | Add new appointment |
| `deleteAppointment(id)` | Remove appointment |
| `toggleDarkMode()` | Toggle dark mode |

#### Hook Usage:
```javascript
const { 
  bookingData, 
  updateBookingData, 
  appointments, 
  addAppointment 
} = useBooking();
```

#### Provider Usage:
```jsx
<BookingProvider>
  <App />
</BookingProvider>
```

---

## 🌐 API SERVICE

### api.js
**Location**: `src/services/api.js`
**Purpose**: Mock API endpoints

#### Services List:
```javascript
[
  { id: 1, name: 'Doctor Consultation', duration: '30 min', price: '$50' },
  { id: 2, name: 'Salon Services', duration: '1 hour', price: '$80' },
  { id: 3, name: 'Dental Checkup', duration: '45 min', price: '$60' },
  { id: 4, name: 'Hair Styling', duration: '1.5 hours', price: '$120' },
  { id: 5, name: 'Massage Therapy', duration: '1 hour', price: '$100' },
]
```

#### Time Slots:
```javascript
['09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
 '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
 '17:00', '17:30', '18:00', '18:30']
```

#### API Methods:
| Method | Returns | Delay |
|--------|---------|-------|
| `getServices()` | Service array | 500ms |
| `getTimeSlots(date)` | Time slots array | 300ms |
| `bookAppointment(data)` | Confirmation object | 1000ms |
| `getAppointments()` | Appointments array | 600ms |
| `cancelAppointment(id)` | Success object | 500ms |
| `validateEmail(email)` | Validation result | 300ms |
| `validatePhone(phone)` | Validation result | 300ms |

---

## 🔗 COMPONENT CONNECTIONS

### Data Flow:
```
Navbar
  ↓
Router
  ├─ Home → (navigate /book)
  ├─ Booking
  │  ├─ ServiceSelector
  │  ├─ DateTimePicker
  │  └─ UserForm
  │      ↓ (navigate /confirmation)
  ├─ Confirmation (navigate /appointments)
  │      ↓
  └─ Appointments
      └─ AppointmentCard (delete)

BookingContext (Global State)
  ↑
  Connected to all components via useBooking()
```

---

## 🎓 LEARNING GUIDE

### Learn About:
1. **Component Architecture** - Navbar, StepIndicator, ServiceSelector...
2. **State Management** - BookingContext, useBooking hook
3. **Form Handling** - UserForm with validation
4. **Routing** - React Router in Booking.jsx
5. **API Integration** - Mock API in api.js
6. **Styling** - Tailwind CSS classes

### Study Order:
1. Start with **Navbar.jsx** (simple component)
2. Then **StepIndicator.jsx** (props usage)
3. Then **ServiceSelector.jsx** (state + API)
4. Then **BookingContext.jsx** (context API)
5. Then **Booking.jsx** (routing + orchestration)
6. Finally all pages together

---

## ✅ Checklist for Understanding

- [ ] Understand Navbar component structure
- [ ] Know how props work in StepIndicator
- [ ] Understand API calls in ServiceSelector
- [ ] Know Context API usage
- [ ] Understand form validation in UserForm
- [ ] Know multi-step workflow
- [ ] Understand conditional rendering
- [ ] Know how routing works

---

**All components follow React best practices and are ready to learn from! 🚀**
