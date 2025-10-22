import React from "react";
import { Button } from "@/components/ui/button";
import { Eye, Trash2 } from "lucide-react";

const History = () => {
  const items = [
    {
      title: "Con mèo đen",
      description:
        "Bí Ẩn và Quyến Rũ: Tất Tần Tật Về Loài Mèo Đen. Mèo đen, với bộ lông huyền bí và đôi mắt rực sáng, luôn là một biểu tượng đầy thu hút và gây tranh cãi. Có người coi chúng là điềm xui, mang đến vận rủi, nhưng cũng có người lại xem chúng là bùa may mắn...",
    },
    {
      title: "iphone 15",
      description:
        "iPhone 15: Tất Tần Tật Những Điều Bạn Cần Biết! Xin chào tất cả các tín đồ công nghệ! Vậy là sau bao ngày mong ngóng, iPhone 15 đã chính thức ra mắt, và dĩ nhiên, nó đã tạo nên một cơn sốt thực sự trong cộng đồng...",
    },
  ];

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <h1 className="text-3xl font-bold mb-8">Hi, here is your history</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, i) => (
          <div
            key={i}
            className="border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <h2 className="font-semibold text-xl mb-2">{item.title}</h2>
            <p className="text-gray-700 text-sm mb-4 leading-relaxed">
              {item.description}
            </p>

            <div className="flex gap-2">
              <Button size="icon" variant="default" className="bg-black hover:bg-gray-800">
                <Eye className="h-4 w-4 text-white" />
              </Button>
              <Button size="icon" variant="destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
