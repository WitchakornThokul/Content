import "./App.css";
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans">
        <nav className="fixed top-0 left-0 w-full bg-white shadow z-50 p-4 flex justify-between items-center">
          <img src="public/esarndotcom.jpg" alt="logo" className="h-12" />
          <div className="space-x-6">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/services" className="hover:text-blue-600">
              Services
            </Link>
            <Link to="/about" className="hover:text-blue-600">
              About
            </Link>
            <Link to="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </div>
        </nav>

        <div className="flex-1 pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        <footer className="w-full bg-gray-900 text-white p-6 text-center mt-auto">
          <p className="text-sm">SmartStart © 2012 | Legal Notice | Terms</p>
        </footer>
      </div>
    </Router>
  );
}

function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="w-full bg-gray-50 text-gray-800">
      <section className="flex flex-col justify-center items-center text-center h-screen px-4 bg-gray-100">
        <h1 className="text-5xl font-bold mb-4">จุดเด่นของบริษัทเรา</h1>
        <p className="text-gray-600 text-lg max-w-2xl">
          เราให้บริการครบวงจร ด้วยทีมงานมืออาชีพ
          มุ่งเน้นผลลัพธ์ที่ชัดเจนและลูกค้าพึงพอใจ
        </p>
      </section>

      <section className="flex flex-col justify-center items-center text-center py-16 w-full bg-white">
        <h2 className="text-3xl font-semibold mb-8">แบรนด์ที่เคยร่วมงาน</h2>
        <div className="flex flex-wrap justify-center items-center gap-8 w-full">
          <img
            src="public/esarndotcom.jpg"
            alt="Brand 1"
            className="h-12 object-contain"
          />
          <img
            src="public/esarndotcom.jpg"
            alt="Brand 2"
            className="h-12 object-contain"
          />
        </div>
      </section>

      <section className="flex flex-col justify-center items-center py-16 w-full bg-gray-50">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          บริการของเรา
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl px-4">
          <ServiceCard
            title="พัฒนาโปรแกรมสำหรับองค์กรและธุรกิจ"
            description="สร้างซอฟต์แวร์ที่ตอบโจทย์การทำงานภายในองค์กรและธุรกิจของคุณ"
          />
          <ServiceCard
            title="Website"
            description="ออกแบบและจัดทำเว็บไซต์ให้สวยงาม ใช้งานง่าย และตอบโจทย์ธุรกิจ"
          />
          <ServiceCard
            title="ระบบบริหารลูกค้า (CRM)"
            description="บริหารการขายและความสัมพันธ์ลูกค้าอย่างครบวงจร เพิ่มประสิทธิภาพการทำงาน"
          />
          <ServiceCard
            title="ออกแบบและจัดทำแอปพลิเคชัน"
            description="พัฒนาแอป iOS และ Android สำหรับธุรกิจและองค์กรของคุณ"
          />
        </div>
      </section>

      <section className="flex flex-col justify-center items-center py-16 w-full bg-white">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          กระบวนการทำงาน
        </h2>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 w-full max-w-6xl px-4">
          {[
            "ปรึกษาและวิเคราะห์ความต้องการ",
            "วางแผนและออกแบบ",
            "พัฒนาและทดสอบ",
            "ส่งมอบและติดตามผล",
          ].map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-4 border rounded-lg shadow-sm hover:shadow-lg transition w-full sm:w-1/4"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-blue-500 text-white rounded-full mb-2 font-bold text-lg">
                {index + 1}
              </div>
              <p className="text-center text-gray-600">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full bg-gray-50 py-16 flex justify-center items-center">
        <div className="w-full max-w-2xl px-4">
          <h2 className="text-3xl font-bold mb-6 text-center">ติดต่อเรา</h2>
          <p>
            บริษัท อีสานดอทคอม จำกัด 555/268 ม.1 ต.บ้านทุ่ม อ.เมืองขอนแก่น
            จ.ขอนแก่น 40000 Office : ชั้น 2 อาคารอุทยานวิทยาศาสตร์
            มหาวิทยาลัยขอนแก่น ถ.กัลปพฤกษ์ ต.ในเมือง อ.เมืองขอนแก่น จ.ขอนแก่น
            40002 Mobile : 0942646926 Email: webmaster@esarn.com
          </p>
          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-white shadow p-6 rounded-xl"
          >
            <div>
              <label className="block text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2"
                rows={5}
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Submit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ title, description }) {
  return (
    <div className="p-6 border rounded-lg shadow-sm hover:shadow-lg transition text-center">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  );
}

function Services() {
  return <section className="p-10 max-w-6xl mx-auto"></section>;
}
function About() {
  return <section className="p-10 max-w-6xl mx-auto text-center"></section>;
}
function Contact() {
  return <section className="p-10 max-w-2xl mx-auto"></section>;
}

export default App;
