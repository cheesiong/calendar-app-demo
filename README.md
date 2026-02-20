# 📅 Calendar App

A simple, responsive calendar application with month view, event management, and local storage persistence. Built with vanilla JavaScript, HTML5, and CSS3 — no frameworks required!

![Calendar App Screenshot](https://via.placeholder.com/800x400/4a90d9/ffffff?text=Calendar+App+Screenshot)

## ✨ Features

- **📆 Month Grid View** - Clean 7-column calendar displaying the current month with days from previous/next months
- **📝 Event Management** - Add, edit, and delete events with title, date, time, and description
- **💾 Local Storage** - Events persist in browser storage across sessions
- **📱 Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **🎨 Clean UI** - Modern design with CSS variables for easy theming
- **⌨️ Keyboard Support** - ESC key to close modal, accessible form controls
- **🔔 Form Validation** - Required fields validation with clear error messages
- **🚀 Fast & Lightweight** - No external dependencies, minimal footprint

## 🚀 Live Demo

Open `index.html` in your browser, or [view the live demo](https://cheesiong.github.io/calendar-app-demo) (if GitHub Pages is enabled).

## 🛠️ Installation & Usage

### Option 1: Direct Download
1. Download or clone this repository
2. Open `index.html` in your web browser
3. Start adding events!

### Option 2: Clone via Git
```bash
git clone https://github.com/cheesiong/calendar-app-demo.git
cd calendar-app-demo
open index.html
```

### Option 3: Local Server (Recommended for development)
```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx serve .

# Then visit http://localhost:8000 or the URL provided
```

## 📖 How to Use

### Adding Events
1. Click **"+ Add Event"** button or click on any day in the calendar
2. Fill in the event details:
   - **Title** (required) - Event name
   - **Date** (required) - Event date
   - **Time** (optional) - Event time
   - **Description** (optional) - Additional details
3. Click **Save** to add the event

### Editing Events
1. Click on an existing event in the calendar
2. Modify the details in the modal
3. Click **Save** to update

### Deleting Events
1. Click on an existing event
2. Click the **Delete** button
3. Confirm the deletion

### Navigating the Calendar
- **<** and **>** buttons - Navigate to previous/next month
- **Today** button - Return to current month

## 🏗️ Project Structure

```
calendar-app-demo/
├── index.html          # Main HTML structure
├── css/
│   └── styles.css     # All styling with CSS variables
├── js/
│   └── calendar.js     # Calendar logic and event management
├── tasks/
│   └── todo.md         # Development checklist
└── README.md           # This file
```

## 🎨 Customization

### Changing Colors
Edit CSS variables in `css/styles.css`:

```css
:root {
    --primary-color: #4a90d9;    /* Main accent color */
    --danger-color: #e74c3c;      /* Delete button */
    --bg-color: #f5f5f5;          /* Page background */
    --card-bg: #ffffff;           /* Calendar cells */
    --today-bg: #fff3cd;         /* Today highlight */
    --event-bg: #4a90d9;         /* Event pills */
    /* ... more variables */
}
```

### Adjusting Grid Size
In `css/styles.css`, modify day cell minimum height:

```css
.day-cell {
    min-height: 100px;  /* Adjust as needed */
}
```

## 🌐 Browser Compatibility

| Browser | Version |
|---------|---------|
| Chrome  | Latest  |
| Firefox | Latest  |
| Safari  | Latest  |
| Edge    | Latest  |
| Mobile Safari | iOS 13+ |
| Chrome Mobile | Android 8+ |

## 💾 Data Storage

Events are stored in your browser's `localStorage` under the key `calendar_events`. Data persists:
- ✅ After page refresh
- ✅ After browser restart
- ❌ When clearing browser data/cache
- ❌ When using private/incognito mode

To manually clear all events:
```javascript
localStorage.removeItem('calendar_events');
```

## 🛣️ Roadmap

Potential future enhancements:
- [ ] Week and day view modes
- [ ] Recurring events
- [ ] Event categories with color coding
- [ ] Export to ICS/iCal format
- [ ] Search and filter events
- [ ] Dark mode toggle

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built as a learning project for vanilla JavaScript
- Inspired by Google Calendar and Apple Calendar interfaces
- Icons and UI patterns follow modern accessibility guidelines

---

**Happy scheduling! 📅✨**
