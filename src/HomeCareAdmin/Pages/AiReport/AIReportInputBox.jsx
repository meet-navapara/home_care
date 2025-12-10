import { useRef, useState } from "react";
import { useSelector } from "react-redux";

export default function AIReportInputBox({
  isChatOwner,
  setLastUserTextParent,
  webSocket,
}) {
  const inputRef = useRef(null);
  const [inputValue, setInputValue] = useState("");
  const [lastUserText, setLastUserText] = useState("");
  const SendLoader = useSelector(
    (state) => state?.apiStatus?.loading?.sendMessage
  );
  const isSendDisabled = !inputValue.trim() || SendLoader || !isChatOwner;

  const handleSend = async () => {
    if (isSendDisabled) return;
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;
    setLastUserText(trimmedValue);
    setLastUserTextParent(trimmedValue);
    webSocket(trimmedValue);
    setInputValue("");
  };
  return (
    <div className="p-3 bg-white w-100 bottom-0 bg-opacity-95 border-t border-gray-200 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <textarea
          ref={inputRef}
          value={inputValue}
          placeholder="Ask Anything..."
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (!isSendDisabled) {
                handleSend();
              }
            }
          }}
          maxLength={500}
          rows={1}
          className="flex-1 py-3 px-3 bg-white border-2 border-info-200 rounded-lg focus:outline-none resize-none disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={isSendDisabled}
          className="w-12 h-12 bg-info-new text-white rounded-full flex items-center justify-center text-xl transition-all duration-300 transform hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <i className="ri-send-plane-fill" />
        </button>
      </div>
    </div>
  );
}
