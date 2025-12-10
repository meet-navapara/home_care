import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AsyncPaginate } from "react-select-async-paginate";
import {
  GetChatsFolderDropdown,
  SaveChatFolder,
} from "../../../Redux/Thunks/Admin/AiReportThunk";
import { SaveChatSchema } from "../../../FormsValidations/Validations";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useParams } from "react-router-dom";

export default function AIReportModel({
  isOpen,
  onClose,
  selectedChat,
  fetchChatsFolder,
  folders,
}) {
  const dispatch = useDispatch();
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [isPublic, setIsPublic] = useState(false);
  const { chatId } = useParams();
  const SaveBtntnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.saveChatFolder
  );
  const folderName = folders; 
  const checkData = folderName?.find((f) =>
    f.Conversations.some((convo) => convo.ChatId == chatId)
  );

  const checkData2 = checkData?.Conversations?.find(
    (convo) => convo.ChatId == chatId
  ); 

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
    setError,
  } = useForm({
    resolver: yupResolver(SaveChatSchema),
    defaultValues: {
      ConversationName: "",
      FolderName: "",
      FolderId: null,
    },
  });

  useEffect(() => {
    if (isOpen && checkData && checkData2) {
      setSelectedFolder({
        value: checkData.FolderId,
        label: checkData.FolderName,
      });
      setValue("FolderId", checkData.FolderId);
      setValue("ConversationName", checkData2.ConversationName || "");
      setValue("Publish", checkData2.Publish || 0);
      setIsPublic(checkData2.Publish === 1);
    }
  }, [isOpen]);

  const mapOptions = (data) => {
    const options = (data || []).map((item) => ({
      value: item.FolderId,
      label: item.FolderName,
    }));
    options.push({ value: "-1", label: "+ New Folder" });
    return options;
  };

  const loadOptions = async (search, loadedOptions, { page }) => {
    try {
      const res = await dispatch(
        GetChatsFolderDropdown({ page: page || 1, search })
      ).unwrap();
      return {
        options: mapOptions(res?.data),
        hasMore: (page || 1) < res?.totalPages,
        additional: {
          page: (page || 1) + 1,
        },
      };
    } catch (error) {
      console.error("Error fetching folders:", error);
      return {
        options: [],
        hasMore: false,
        additional: { page: 1 },
      };
    }
  };

  const handleFolderChange = (option) => {
    setSelectedFolder(option);
    setValue("FolderId", option?.value);
    if (option?.value === "-1") {
      setShowNewFolderInput(true);
    } else {
      setShowNewFolderInput(false);
    }
  };

  const onSubmit = (values) => {
    setServerError(null);
    const payload = {
      FolderId: selectedFolder?.value !== "-1" ? selectedFolder?.value : null,
      FolderName: showNewFolderInput ? values.FolderName : null,
      ConversationName: values.ConversationName || null,
      Publish: isPublic ? 1 : 0,
      ChatId: selectedChat?.ChatId || null,
    };
    dispatch(
      SaveChatFolder({
        chatId: payload.ChatId,
        data: payload,
        buttonKey: "saveChatFolder",
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("save-chat-folder-close").click();
        fetchChatsFolder();
        setServerError(null);
        reset();
        setShowNewFolderInput(false);
        setSelectedFolder(null);
        setIsPublic(true);
        onClose();
      })
      .catch((err) => {
        if (err?.message && typeof err.message === "object") {
          Object.entries(err.message).forEach(([field, msg]) => {
            setError(field, { type: "server", message: msg });
          });
        } else if (typeof err?.message === "string") {
          setServerError(err.message);
        } else {
          setServerError("Something went wrong.");
        }
      });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed modal zoomIn chatbox-modal show inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100000]">
      <div className="modal-dialog modal-dialog-centered modal-md w-100 transform transition-all duration-300">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title">Save Conversation</h5>
            <button
              type="button"
              id="save-chat-folder-close"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={() => {
                reset();
                setSelectedFolder(null);
                setShowNewFolderInput(false);
                setIsPublic(false);
                onClose();
              }}
            />
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-body my-4 px-3">
              <div>
                <label className="form-label">Conversation Name</label>
                <input
                  type="text"
                  placeholder="Enter conversation name..."
                  className={`form-control ${
                    errors.ConversationName ? "is-invalid" : ""
                  }`}
                  maxLength={50}
                  {...register("ConversationName")}
                />
                {errors.ConversationName && (
                  <p className="invalid-feedback">
                    {errors.ConversationName.message}
                  </p>
                )}
                {serverError && (
                  <p className="text-red-600 mt-2">{serverError}</p>
                )}
              </div>
              <div className="mt-3">
                <label className="form-label">Select Folder</label>
                <AsyncPaginate
                  value={selectedFolder}
                  loadOptions={loadOptions}
                  onChange={handleFolderChange}
                  additional={{ page: 1 }}
                  classNamePrefix="select2-dropdown"
                  placeholder="Select..."
                  isClearable
                  debounceTimeout={500}
                />
                <input type="hidden" {...register("FolderId")} />
                {errors.FolderId && (
                  <p className="invalid-feedback block">
                    {errors.FolderId.message}
                  </p>
                )}
                {showNewFolderInput && (
                  <div className="mt-3">
                    <input
                      type="text"
                      placeholder="Folder name"
                      className="form-control"
                      maxLength={20}
                      {...register("FolderName")}
                    />
                    {errors.FolderName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.FolderName.message}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <label className="form-label mb-0 mr-2 font-medium">
                  Visibility:
                </label>
                <button
                  type="button"
                  onClick={() => setIsPublic(!isPublic)}
                  className={`relative flex items-center h-6 w-11 rounded-full transition-colors duration-300 ${
                    isPublic ? "bg-green-500" : "bg-gray-400"
                  }`}
                >
                  <span
                    className={`inline-block w-5 h-5 transform bg-white rounded-full shadow ring-0 transition-transform duration-300 ${
                      isPublic ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
                <span
                  className={`font-semibold ${
                    isPublic ? "text-green-600" : "text-gray-600"
                  }`}
                >
                  {isPublic ? "Public" : "Private"}
                </span>
              </div>
            </div>
            <div className="modal-footer m-0 bg-light">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  onClick={() => {
                    reset();
                    setSelectedFolder(null);
                    setShowNewFolderInput(false);
                    setIsPublic(false);
                    onClose();
                  }}
                >
                  <i className="ri-close-line align-bottom" /> No
                </button>
                <button
                  type="submit"
                  disabled={SaveBtntnLoader}
                  className="btn btn-primary btn-primary-new btn-padding"
                >
                  {SaveBtntnLoader ? (
                    <span className="spinner-border spinner-border-sm text-white me-2" />
                  ) : (
                    <i className="ri-check-line me-1" />
                  )}
                  Save
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
