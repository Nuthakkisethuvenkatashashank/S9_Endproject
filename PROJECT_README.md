# 🎫 Appointment Booking System (PS-19)

A modern, colorful, and fully responsive **React Single Page Application** for booking appointments with a complete multi-step workflow, state management using Context API, and Tailwind CSS styling.

## ✨ Features

### 📱 Pages & Routing (with React Router)
- **Home Page** (`/`) - Landing page with features, services, and statistics
- **Booking** (`/book`) - Multi-step appointment booking workflow
- **Confirmation** (`/confirmation`) - Review and confirm booking details
- **My Appointments** (`/appointments`) - View, manage, and delete appointments

### 🎯 Booking Workflow (4 Steps)
1. **Select Service** - Choose from 5 available services
2. **Select Date & Time** - Pick date (up to 60 days in advance) and time slot
3. **Enter Details** - Provide name, email, phone, and optional notes
4. **Confirmation** - Review and confirm the booking
5. **Success** - Get booking reference ID and confirmation

### 🎨 UI/UX Features
- **Colorful Gradient Theme** - Primary (Indigo #4F46E5) + Secondary (Green #22C55E)
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Card-based Layout** - Modern card components with shadow effects
- **Progress Indicator** - Visual step progress with animated indicators
- **Loading Spinners** - Smooth loading states during API calls
- **Form Validation** - Client-side validation for all form fields
- **Success/Error Alerts** - Toast-like notifications for user feedback
- **Dark Mode Toggle** - Theme switching capability

### 🔧 State Management
- **Context API** - Global state management for booking data
- **Custom Hooks** - `useBooking()` hook for easy context access
- **Form State** - Multi-step form data persistence

### 🌐 API Integration
- **Mock API Service** - Simulated REST API endpoints
- **HTTP Simulations** - Realistic delays to mimic real API calls
- **Data Persistence** - Appointments stored in context

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation bar with links & dark mode toggle
│   ├── StepIndicator.jsx   # Progress indicator for booking steps
│   ├── ServiceSelector.jsx # Step 1: Service selection
│   ├── DateTimePicker.jsx  # Step 2: Date & time selection
│   ├── UserForm.jsx        # Step 3: User details form
│   └── AppointmentCard.jsx # Reusable appointment card component
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── Booking.jsx         # Main booking workflow container
│   ├── Confirmation.jsx    # Review & confirm booking
│   └── Appointments.jsx    # View all appointments
├── services/
│   └── api.js              # Mock API service with all endpoints
├── context/
│   └── BookingContext.jsx  # Global state management
├── App.jsx                 # Main app with routing
├── main.jsx                # React entry point
└── index.css               # Tailwind CSS + custom styles
```

## 📦 Tech Stack

- **React 19.2** - UI library
- **React Router 6** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Axios** - HTTP client (for API integration)
- **Context API** - State management

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project folder:**
   ```bash
   cd path/to/endproject
   ```

2. **Install dependencies** (already done):
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Navigate to `http://localhost:5173/`
   - The app will automatically reload on file changes

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📋 Available Services

1. **Doctor Consultation** - 30 min ($50)
2. **Salon Services** - 1 hour ($80)
3. **Dental Checkup** - 45 min ($60)
4. **Hair Styling** - 1.5 hours ($120)
5. **Massage Therapy** - 1 hour ($100)

## ⏰ Available Time Slots

The system offers 16 time slots throughout the day:
- Morning: 09:00 - 11:30 (30-min intervals)
- Afternoon: 14:00 - 18:30 (30-min intervals)

## 🎯 Form Validation

### Service Selection
- Required: Select a service

### Date & Time Selection
- Required: Select a date within the next 60 days
- Required: Select an available time slot

### User Details
- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format (xxx@xxx.xxx)
- **Phone**: Required, exactly 10 digits
- **Notes**: Optional, any length

## 🌈 Color Scheme

- **Primary**: `#4F46E5` (Indigo) - Main brand color
- **Secondary**: `#22C55E` (Green) - Success/confirmation color
- **Background**: Gradient from slate to blue (light theme)
- **Dark Mode**: Planned enhancement

## 📲 Component Details

### Navbar
- Logo and brand name
- Quick navigation links
- Dark mode toggle button
- Sticky positioning

### StepIndicator
- Shows current step progress
- Visual indicators (circles and connectors)
- Animated progress bar

### ServiceSelector
- Grid layout of services
- Service details (name, duration, price)
- Interactive selection with visual feedback

### DateTimePicker
- Inline date picker with min/max constraints
- Time slots grid
- Real-time updates

### UserForm
- Text inputs for name, email, phone
- Textarea for notes
- Real-time validation with error messages
- Booking summary preview

### AppointmentCard
- Service, date, and time display
- Patient contact information
- Status badge
- Edit and delete actions

## 🔌 API Service (Mock)

The `api.js` file provides:

```javascript
api.getServices()           // Get all available services
api.getTimeSlots(date)      // Get available time slots for a date
api.bookAppointment(data)   // Create new appointment
api.getAppointments()       // Get all appointments
api.cancelAppointment(id)   // Cancel an appointment
api.validateEmail(email)    // Validate email format
api.validatePhone(phone)    // Validate phone number
```

Each endpoint simulates realistic API delays (300-1500ms).

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR',
    // ...
  }
}
```

### Add More Services
Update `src/services/api.js`:
```javascript
export const services = [
  // Add new services here
];
```

### Modify Time Slots
Edit `src/services/api.js`:
```javascript
export const timeSlots = [
  // Add/remove time slots
];
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

## 🚨 Form Validation Rules

- Name: 2-100 characters
- Email: Valid email format (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- Phone: Exactly 10 digits
- Notes: Any length (optional)

## ✅ Bonus Features Implemented

- ✅ Dark mode toggle (in Navbar)
- ✅ Calendar UI (Date picker)
- ✅ Delete appointment option (AppointmentCard)
- ✅ Form validation with error messages
- ✅ Conditional rendering
- ✅ Loading spinners
- ✅ Success/error alerts
- ✅ Appointment summary preview
- ✅ Statistics dashboard
- ✅ Filter and sort appointments

## 📝 Comments & Code Quality

- All components have clear comments
- Functions are well-documented
- State management is clean and organized
- Following React best practices
- ESLint configured for code quality

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is already in use:
```bash
npm run dev -- --port 3000
```

### Module Not Found Errors
Clear node_modules and reinstall:
```bash
rm -rf node_modules
npm install
```

### Tailwind CSS Not Working
Ensure `index.css` is imported in `main.jsx`

## 🔄 Git Workflow

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Appointment booking system"

# Create a new branch
git checkout -b feature/new-feature
```

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [React Router Guide](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)

## 🎓 Viva Questions & Answers

### Q1: What is Context API and why use it?
**A:** Context API provides a way to share state globally without prop drilling. It's ideal for managing global state like booking data across components.

### Q2: What are React Hooks?
**A:** Hooks are functions that let you use state and other React features. Common ones: `useState`, `useContext`, `useEffect`.

### Q3: Explain the booking workflow?
**A:** It's a 4-step process: Select Service → Choose Date/Time → Enter Details → Confirmation. Each step validates data before proceeding.

### Q4: What's the purpose of validation?
**A:** Validation ensures data integrity, prevents invalid submissions, and provides better user feedback.

### Q5: How does routing work in React?
**A:** React Router intercepts URL changes and renders different components without full page refresh (SPA behavior).

### Q6: What are controlled components?
**A:** Components where form data is controlled by React state, allowing real-time validation and updates.

### Q7: Explain component lifecycle?
**A:** Components go through: mounting → updating → unmounting. Hooks like `useEffect` help manage side effects.

### Q8: What's the difference between state and props?
**A:** State is internal and mutable, while props are external and immutable. Used for component communication.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created for FEFD Skill Development - Appointment Booking System (PS-19)

---

**Happy Coding! 🚀**

For any issues or improvements, feel free to modify and customize the code!
