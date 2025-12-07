import { useState } from "react";
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  Download,
  FileText,
  Send,
} from "lucide-react";

interface ManageAttendanceProps {
  user: any;
}

interface AttendanceRecord {
  id: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "present" | "absent" | "late";
  hours: string;
}

interface ExcuseLetter {
  id: string;
  date: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
}

export function ManageAttendance({
  user,
}: ManageAttendanceProps) {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [showMarkAttendance, setShowMarkAttendance] =
    useState(false);
  const [showExcuseForm, setShowExcuseForm] = useState(false);
  const [studentView, setStudentView] = useState<
    "attendance" | "excuses"
  >("attendance");
  const [excuseFormData, setExcuseFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    reason: "",
  });

  // Mock attendance data
  const [attendanceRecords] = useState<AttendanceRecord[]>([
    {
      id: "1",
      date: "2025-12-07",
      checkIn: "09:00 AM",
      checkOut: "05:30 PM",
      status: "present",
      hours: "8.5",
    },
    {
      id: "2",
      date: "2025-12-06",
      checkIn: "09:15 AM",
      checkOut: "05:45 PM",
      status: "late",
      hours: "8.5",
    },
    {
      id: "3",
      date: "2025-12-05",
      checkIn: "09:00 AM",
      checkOut: "05:30 PM",
      status: "present",
      hours: "8.5",
    },
    {
      id: "4",
      date: "2025-12-04",
      checkIn: "09:00 AM",
      checkOut: "05:30 PM",
      status: "present",
      hours: "8.5",
    },
    {
      id: "5",
      date: "2025-12-03",
      checkIn: "-",
      checkOut: "-",
      status: "absent",
      hours: "0",
    },
  ]);

  // Mock excuse letters data
  const [excuseLetters, setExcuseLetters] = useState<
    ExcuseLetter[]
  >([
    {
      id: "1",
      date: "2025-12-03",
      reason: "Medical appointment",
      status: "approved",
    },
    {
      id: "2",
      date: "2025-11-28",
      reason: "Family emergency",
      status: "pending",
    },
  ]);

  const handleMarkAttendance = () => {
    setShowMarkAttendance(false);
    // Mock marking attendance
    alert("Attendance marked successfully!");
  };

  const handleSubmitExcuse = (e: React.FormEvent) => {
    e.preventDefault();
    const newExcuse: ExcuseLetter = {
      id: String(excuseLetters.length + 1),
      date: excuseFormData.date,
      reason: excuseFormData.reason,
      status: "pending",
    };
    setExcuseLetters([newExcuse, ...excuseLetters]);
    setExcuseFormData({
      date: new Date().toISOString().split("T")[0],
      reason: "",
    });
    setShowExcuseForm(false);
    alert("Excuse letter submitted successfully!");
  };

  const isStudent = user.role === "student";

  const stats = {
    present: attendanceRecords.filter(
      (r) => r.status === "present",
    ).length,
    absent: attendanceRecords.filter(
      (r) => r.status === "absent",
    ).length,
    late: attendanceRecords.filter((r) => r.status === "late")
      .length,
    totalHours: attendanceRecords.reduce(
      (sum, r) => sum + parseFloat(r.hours),
      0,
    ),
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2>Attendance Management</h2>
        {isStudent ? (
          <button
            onClick={() => setShowExcuseForm(!showExcuseForm)}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            <FileText className="w-5 h-5" />
            Submit Excuse Letter
          </button>
        ) : (
          <button
            onClick={() =>
              setShowMarkAttendance(!showMarkAttendance)
            }
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Mark Attendance
          </button>
        )}
      </div>

      {/* Student View Toggle */}
      {isStudent && (
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setStudentView("attendance")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              studentView === "attendance"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            View Attendance Records
          </button>
          <button
            onClick={() => setStudentView("excuses")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              studentView === "excuses"
                ? "bg-purple-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            View Excuse Letters
          </button>
        </div>
      )}

      {/* Mark Attendance Panel */}
      {showMarkAttendance && !isStudent && (
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="mb-4">Mark Today's Attendance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) =>
                  setSelectedDate(e.target.value)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">
                Check In Time
              </label>
              <input
                type="time"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleMarkAttendance}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Check In
            </button>
            <button
              onClick={() => setShowMarkAttendance(false)}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Present Days</p>
              <p className="text-green-600">{stats.present}</p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Absent Days</p>
              <p className="text-red-600">{stats.absent}</p>
            </div>
            <XCircle className="w-10 h-10 text-red-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Late Days</p>
              <p className="text-orange-600">{stats.late}</p>
            </div>
            <Clock className="w-10 h-10 text-orange-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Hours</p>
              <p className="text-blue-600">
                {stats.totalHours}
              </p>
            </div>
            <Calendar className="w-10 h-10 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Excuse Letters Section (for students only) */}
      {isStudent && studentView === "excuses" && (
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="p-6 border-b">
            <h3>Excuse Letters</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Reason
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {excuseLetters.map((letter) => (
                  <tr
                    key={letter.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 text-gray-900">
                      {letter.date}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {letter.reason}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full ${
                          letter.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : letter.status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {letter.status.charAt(0).toUpperCase() +
                          letter.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Excuse Form */}
      {showExcuseForm && isStudent && (
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="mb-4">Submit Excuse Letter</h3>
          <form
            onSubmit={handleSubmitExcuse}
            className="space-y-4"
          >
            <div>
              <label className="block text-gray-700 mb-2">
                Date of Absence
              </label>
              <input
                type="date"
                value={excuseFormData.date}
                onChange={(e) =>
                  setExcuseFormData({
                    ...excuseFormData,
                    date: e.target.value,
                  })
                }
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">
                Reason for Absence
              </label>
              <textarea
                value={excuseFormData.reason}
                onChange={(e) =>
                  setExcuseFormData({
                    ...excuseFormData,
                    reason: e.target.value,
                  })
                }
                required
                rows={4}
                placeholder="Please provide a detailed reason for your absence..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex items-center gap-2 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Send className="w-5 h-5" />
                Submit
              </button>
              <button
                type="button"
                onClick={() => setShowExcuseForm(false)}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Attendance Records */}
      {(!isStudent || studentView === "attendance") && (
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b flex items-center justify-between">
            <h3>Attendance Records</h3>
            <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Check In
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Check Out
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Hours
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {attendanceRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 text-gray-900">
                      {record.date}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {record.checkIn}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {record.checkOut}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {record.hours}h
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full ${
                          record.status === "present"
                            ? "bg-green-100 text-green-700"
                            : record.status === "absent"
                              ? "bg-red-100 text-red-700"
                              : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {record.status.charAt(0).toUpperCase() +
                          record.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}