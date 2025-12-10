import React, { useState } from "react";
import {
  Slider,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Popover,
} from "@mui/material";
import { AiFillAudio } from "react-icons/ai";
import { MdAudiotrack } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import ReactSelect from "react-select";
import DurationSliderCard from "./DurationSliderCard";
import { Link } from "react-router-dom";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function AiWorkFlowAgentAddSetup() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [activeTab, setActiveTab] = useState("basic");
  const [age, setAge] = useState("");
  const [value, setValue] = useState(45);

  const open = Boolean(anchorEl);
  const id = open ? "custom-popover" : undefined;

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleChange = (event) => setAge(event.target.value);
  const handleSliderChange = (e, newValue) => setValue(newValue);

  const options = [
    { value: "shimmer", label: "Shimmer" },
    { value: "nova", label: "Nova" },
    { value: "echo", label: "Echo " },
  ];

  const tabs = [
    { id: "basic", label: "Basic", disabled: false },
    { id: "modal", label: "Modal Settings", disabled: false },
    { id: "dispatch", label: "Dispatch Settings", disabled: false },
    { id: "privacy", label: "Privacy", disabled: false },
    { id: "call", label: "Call Timeout settings", disabled: false },
    { id: "speaking", label: "Stop Speaking Plan", disabled: false },
  ];

  const content = {
    basic: (
      <div className="row">
        {/* Agent Name */}
        <div className="col-4 mt-2">
          <label htmlFor="AgentName" className="ft-14 text-dark">
            Agent Name<span className="text-danger">*</span>
          </label>
          <Box
            component="form"
            sx={{ "& .MuiTextField-root": { m: 1, width: "100%" } }}
            noValidate
            autoComplete="off"
          >
            <TextField
              label="Agent Name"
              id="outlined-size-small"
              size="small"
            />
          </Box>
        </div>

        {/* Voice */}
        <div className="col-4 mt-2">
          <label className="ft-14 block text-dark">
            Voice<span className="text-danger">*</span>
          </label>
          <ReactSelect
            value={selectedOption}
            onChange={setSelectedOption}
            options={options}
            placeholder="Search or select..."
            isSearchable={true}
            styles={{
              control: (provided) => ({
                ...provided,
                padding: "4px",
                marginTop: "7px",
                minHeight: "30px",
              }),
              valueContainer: (provided) => ({
                ...provided,
                padding: "6px 12px",
              }),
            }}
          />
        </div>

        {/* Language */}
        <div className="col-4 mt-2">
          <label className="ft-14 text-dark">
            Languages<span className="text-danger">*</span>
          </label>
          <FormControl fullWidth sx={{ m: 1 }} size="small">
            <InputLabel id="demo-select-small-label">Select</InputLabel>
            <Select value={age} onChange={handleChange}>
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              <MenuItem value={10}>English</MenuItem>
              <MenuItem value={20}>Spanish</MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* Prompt with popover */}
        <div className="col mt-3">
          <div className="flex justify-between items-center">
            <label className="ft-14 text-dark mb-0">
              Prompt<span className="text-danger">*</span>
            </label>
            <button
              aria-describedby={id}
              onClick={handleClick}
              className="mb-2 btn-info btn btn-sm"
            >
              <i className="ri-ai-generate"></i> Generate
            </button>
          </div>
          <textarea
            className="form-control"
            rows="6"
            placeholder="Enter your prompt here..."
          ></textarea>
          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{ vertical: "left", horizontal: "left" }}
            transformOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <div className="card mb-0 rounded-lg shadow-md bg-white border border-gray-200">
              <div className="card-header bg-gray-100 px-4 py-3 border-b border-gray-300">
                <h2 className="text-lg mb-0 font-semibold text-gray-800">
                  AI Prompt Generator
                </h2>
                <p className="text-[13px] text-gray-500">
                  Enter your query below to generate AI-powered suggestions
                </p>
              </div>
              <div className="card-body px-4 py-3">
                <input
                  type="text"
                  placeholder="Type your prompt..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="card-footer px-4 py-3 border-t border-gray-300 text-right">
                <Link className="bg-green-600 hover:bg-green-700 text-[12px] text-white font-normal px-3 py-2 rounded-md">
                  <i className="ri-magic-line mr-1"></i> Generate
                </Link>
              </div>
            </div>
          </Popover>
        </div>
      </div>
    ),

    dispatch: (
      <div className="row">
        {/* Timezone */}
        <div className="col-4">
          <label className="ft-14 text-dark mb-[5px]">
            Timezone<span className="text-danger">*</span>
          </label>
          <FormControl fullWidth sx={{ m: 1 }} size="small">
            <InputLabel id="demo-select-small-label">Select</InputLabel>
            <Select value={age} onChange={handleChange}>
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              <MenuItem value={10}>America/New_York</MenuItem>
              <MenuItem value={20}>America/Los_Angeles</MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* Start Time (DateTimePicker without DemoContainer) */}
        <div className="col-4 mt-1">
          <label className="ft-14 text-dark">
            Start Time<span className="text-danger">*</span>
          </label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateTimePicker
              label="Select date & Time"
              slotProps={{
                textField: {
                  InputProps: { sx: { py: 0.5, fontSize: 12 } },
                  size: "small",
                },
              }}
            />
          </LocalizationProvider>
        </div>

        {/* From Number */}
        <div className="col-4 mt-1">
          <label className="ft-14 text-dark">
            From Number<span className="text-danger">*</span>
          </label>
          <Box
            component="form"
            sx={{ "& .MuiTextField-root": { m: 1, width: "100%" } }}
            noValidate
            autoComplete="off"
          >
            <TextField
              label="Form Number"
              id="outlined-size-small"
              size="small"
            />
          </Box>
        </div>
      </div>
    ),
    // ...baaki tabs same rahenge
  };

  return (
    <>
      <UseTitle formattedTitle="Ai Workflow Agent Add Setup | Ai Workflow Agent" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          <div className="container-fluid mt-2">
            <div className="row mt-2">
              <div className="col-auto ms-auto">
                <Link
                  className="ft-13 btn btn-danger btn-danger-new btn-padding me-1"
                  to="/admin/ai-workflow-agent/setup"
                >
                  Back to Setup
                </Link>
              </div>
            </div>

            {/* Tabs */}
            <div className="mx-auto px-2 py-2">
              <div className="flex space-x-2 mb-4 border-1 border-[#83838396] rounded relative">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <motion.button
                      key={tab.id}
                      disabled={tab.disabled}
                      onClick={() => !tab.disabled && setActiveTab(tab.id)}
                      whileHover={!tab.disabled ? { scale: 1.05 } : {}}
                      whileTap={!tab.disabled ? { scale: 0.97 } : {}}
                      className={`relative px-4 py-2 text-sm font-medium rounded-t-md py-3 transition-all duration-200
                        ${
                          tab.disabled
                            ? "text-gray-400 cursor-not-allowed"
                            : isActive
                            ? "text-blue-600"
                            : "text-gray-600 hover:text-blue-500"
                        }
                      `}
                    >
                      {tab.label}
                      {isActive && (
                        <motion.div
                          layoutId="underline"
                          className="absolute left-0 right-0 -bottom-[1px] h-1 bg-blue-600 rounded-t"
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30,
                          }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Content */}
              <div className="relative min-h-[150px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full bg-white border px-3 pt-2 pb-3 rounded shadow"
                  >
                    {content[activeTab]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Add Button */}
            <div className="flex justify-end">
              <button className="bg-primary-new hover:bg-blue-700 text-white font-normal py-2 px-4 rounded shadow-md">
                + Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
