import React, { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  question: string;
};

const ConsultationPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    question: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data?.ok !== true) {
        const msg = data?.error || "Gửi đăng ký thất bại. Vui lòng thử lại.";
        throw new Error(msg);
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err?.message || "Gửi đăng ký thất bại. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl text-center">
        <h1 className="text-3xl font-bold text-brand-blue mb-4">Cảm ơn bạn đã đăng ký!</h1>
        <p className="text-gray-700">
          Chúng tôi đã nhận được yêu cầu của bạn. Tư vấn viên sẽ liên hệ với bạn trong thời gian sớm nhất.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-xl">
      <h1 className="text-3xl font-bold text-brand-blue mb-2">Đăng ký nhận tư vấn</h1>
      <p className="text-gray-600 mb-6">
        Điền vào biểu mẫu dưới đây để nhận tư vấn cá nhân và các thông tin tuyển sinh mới nhất.
      </p>

      {errorMsg && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Họ và tên
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            Số điện thoại
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue"
          />
        </div>

        <div>
          <label htmlFor="question" className="block text-sm font-medium text-gray-700">
            Câu hỏi hoặc vấn đề cần tư vấn
          </label>
          <textarea
            id="question"
            name="question"
            rows={4}
            value={formData.question}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue"
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-brand-blue text-white py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium hover:bg-blue-900 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors"
          >
            {isLoading ? "Đang gửi..." : "Gửi đăng ký"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConsultationPage;
