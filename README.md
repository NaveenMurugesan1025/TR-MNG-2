# Training Management System

A professional, feature-rich React web application for managing subjects, courses, batches, and student enrollments with enterprise-grade data integrity and validation.

## 🚀 Features

### Core Functionality
- **Subject Management**: Create, view, and delete subjects with duplicate prevention
- **Course Management**: Create courses linking multiple subjects with comprehensive validation
- **Batch Management**: Schedule batches with time validation and conflict detection
- **Student Management**: Enroll students in courses and batches with time conflict validation

### Technical Excellence
- **Data Integrity**: Prevents orphaned relationships and inconsistent states
- **Validation Depth**: Client-side validation for all operations
- **Unique Identifiers**: Uses UUIDs instead of array indices or names
- **LocalStorage Persistence**: All data persists across browser sessions
- **Defensive Programming**: Comprehensive error handling and edge case management
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Toast Notifications**: Real-time user feedback for all operations
- **Confirmation Dialogs**: Destructive actions require explicit confirmation

## 📋 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Top navigation bar
│   ├── Footer.jsx              # Footer with links
│   ├── Dashboard.jsx           # Overview statistics
│   ├── SubjectManagement.jsx   # Subject CRUD operations
│   ├── CourseManagement.jsx    # Course CRUD with subject linking
│   ├── BatchManagement.jsx     # Batch scheduling
│   ├── StudentManagement.jsx   # Student enrollment
│   ├── Modal.jsx               # Reusable modal component
│   ├── ConfirmDialog.jsx       # Confirmation dialog
│   ├── Button.jsx              # Reusable button component
│   ├── FormComponents.jsx      # Form inputs (TextInput, Select, etc.)
│   └── ToastContainer.jsx      # Toast notification system
├── context/
│   └── TrainingContext.jsx     # Global state management and business logic
├── App.jsx                     # Main application component
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

## 🏗️ Data Model Design

### Entity Relationships

```
Subject (id, name)
    ↓ (many-to-many through Course)
    ├─→ Course (id, name, subjectIds[], createdAt)
            ↓ (one-to-many)
            ├─→ Batch (id, name, courseId, startTime, endTime, createdAt)
                    ↓ (one-to-many)
                    ├─→ Student (id, name, courseId, batchId, enrolledAt)
```

### Key Design Decisions

1. **Unique Identifiers**: All entities use generated IDs (`generateId()`) instead of array indices or names
2. **Normalization**: String inputs are trimmed and lowercase for comparison
3. **Course-Batch Link**: Batches reference specific courses to prevent orphaned relationships
4. **Student Validation**: Students reference both courseId and batchId with cross-validation

## 🛡️ Data Integrity Mechanisms

### Duplicate Prevention
- **Subjects**: Case-insensitive duplicate checking
- **Courses**: Case-insensitive with subject combination validation
- **Batches**: Duplicate names prevented per course
- **Students**: Prevents duplicate enrollments in same batch

### Referential Integrity
- **Subject Deletion**: Blocked if used in any course
- **Course Deletion**: Blocked if batches exist
- **Batch Deletion**: Blocked if students are enrolled
- **Student Management**: Automatically validated against course-batch relationship

### Validation Rules

#### Subject Rules
```javascript
- Name is mandatory and must be trimmed
- Duplicate subjects prevented (case-insensitive)
- Cannot delete if associated with courses
```

#### Course Rules
```javascript
- Name is mandatory
- Minimum 2 subjects required
- Duplicate prevention (case-insensitive)
- Uses unique identifier for all lookups
- Cannot delete if batches exist
```

#### Batch Rules
```javascript
- Name is mandatory
- Start time must be before end time
- Duplicate batch names prevented per course
- Must reference valid course
- Cannot delete if students enrolled
- All time validations performed
```

#### Student Rules
```javascript
- All fields mandatory (name, course, batch)
- Batch must belong to selected course
- Time conflict validation with other batches
- Prevents duplicate enrollments
- Batch selection re-validated during submission
```

## 🎯 Edge Cases Handled

1. **Time Conflicts**: Students cannot be enrolled in overlapping batch times
2. **Orphaned Data**: Deletion cascades prevent orphaned relationships
3. **Invalid State Transitions**: All form data validated before state changes
4. **Case Sensitivity**: String comparisons normalized to lowercase
5. **Input Sanitization**: All inputs trimmed and validated
6. **Empty States**: Graceful handling of empty lists with helpful messages
7. **Batch Availability**: Batch dropdown only shows batches for selected course
8. **Reference Validation**: Student batch re-validated against selected course

## 💾 LocalStorage Persistence

All data is automatically saved to browser's LocalStorage:
- Subjects list
- Courses list
- Batches list
- Students list

Data persists across browser sessions and is automatically loaded on refresh.

## 🎨 UI/UX Features

### Design Excellence
- Clean, modern interface with Tailwind CSS
- Color-coded sections for easy navigation
- Visual hierarchy with proper typography
- Responsive grid layouts for all screen sizes

### User Feedback
- Toast notifications for all operations (success, error, warning, info)
- Confirmation dialogs for destructive actions
- Clear validation error messages
- Disabled states for impossible actions
- Loading states where appropriate
- Helpful placeholder text in forms

### Accessibility
- Semantic HTML structure
- Proper form labels and ARIA attributes
- Keyboard navigation support
- High contrast design
- Mobile-responsive interface

## 🔍 Validation Examples

### Subject Addition
```javascript
// Validated:
✓ Name is required and non-empty
✓ No duplicate subjects (case-insensitive)
✓ Input is trimmed
✗ Duplicate "Business Management" with "business management" prevented
```

### Course Creation
```javascript
// Validated:
✓ Course name is required
✓ Minimum 2 subjects selected
✓ No duplicate courses
✓ All subjects exist
```

### Batch Creation
```javascript
// Validated:
✓ Batch name is required
✓ Course exists
✓ Start time < End time
✓ No duplicate names per course
✓ Time format is valid (HH:MM)
```

### Student Enrollment
```javascript
// Validated:
✓ Student name is required
✓ Selected course exists
✓ Selected batch belongs to course
✓ No time conflicts with other batches
✓ No duplicate enrollments
```

## 📊 Dashboard

The dashboard displays real-time statistics:
- Total number of subjects
- Total number of courses
- Total number of batches
- Total number of enrolled students

All statistics update reactively when data changes.

## 🛠️ Technologies Used

- **React 18**: Modern component architecture with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Context API**: Global state management
- **LocalStorage API**: Data persistence

## 📦 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Development server runs at `http://localhost:3000`

## 🧪 Testing Scenarios

### Test Case 1: Subject Management
1. Add subject "Mathematics"
2. Try adding "MATHEMATICS" → Should prevent duplicate
3. Add another subject "Science"
4. Try deleting "Mathematics" used by course → Should block
5. Delete unused subject → Should succeed

### Test Case 2: Course Creation
1. Create course "Physics Course" with ["Physics", "Mathematics"]
2. Try creating with only 1 subject → Should block
3. Try creating duplicate course → Should prevent
4. Create "Biology Course" with 2 subjects successfully

### Test Case 3: Batch & Time Validation
1. Create batch "Batch A" for course with time 09:00-11:00
2. Create batch "Batch B" with time 10:00-12:00 (overlap)
3. Enroll student in Batch A
4. Try enrolling same student in Batch B → Should prevent (time conflict)

### Test Case 4: Student Enrollment
1. Select course "Physics"
2. Batch dropdown shows only Physics batches
3. Change course to "Chemistry"
4. Batch dropdown updates automatically
5. Enroll student successfully

## 📝 Assumptions Made

1. **Business Rules**:
   - A batch belongs to only one course
   - A student can be in one batch per course
   - Time slots cannot overlap for same student
   - Subjects are reusable across courses

2. **Data Model**:
   - UUIDs are sufficient for unique identification
   - LocalStorage capacity is adequate for expected data volume
   - No user authentication/authorization needed for MVP

3. **UI/UX**:
   - Desktop-first responsive design
   - Modal dialogs for form operations
   - Toast notifications for all feedback

## ⚡ Trade-offs Made

1. **LocalStorage vs Backend**:
   - **Choice**: LocalStorage for simplicity
   - **Trade-off**: Single browser, no sync across devices
   - **Benefit**: No server required, instant persistence

2. **Case-Insensitive Comparison**:
   - **Choice**: Normalize to lowercase
   - **Trade-off**: Display name may differ from input
   - **Benefit**: Prevents duplicate "Math" and "MATH"

3. **Eager Validation**:
   - **Choice**: Validate on form submission
   - **Trade-off**: Slight delay in feedback
   - **Benefit**: Comprehensive error messages

4. **No Batch Editing**:
   - **Choice**: Delete and recreate
   - **Trade-off**: Loss of enrollment if batch time changes
   - **Benefit**: Simplified state management

## 🎯 Quality Metrics

- **Code Quality**: Modular, reusable components
- **Type Safety**: PropTypes-ready (extension ready)
- **Error Handling**: Comprehensive try-catch at store level
- **User Feedback**: Toast + Dialog for all operations
- **Accessibility**: Semantic HTML + Keyboard support
- **Performance**: Memoized selectors, optimized re-renders

## 🔐 Security Notes

- All data stored locally (browser storage)
- No sensitive data transmission
- Input sanitization via trim()
- XSS prevention through React's escaping
- No authentication needed for MVP

## 📞 Support & Contributing

For issues or suggestions, please create an issue or pull request.

---

**Built with ❤️ for enterprise-quality training management**
