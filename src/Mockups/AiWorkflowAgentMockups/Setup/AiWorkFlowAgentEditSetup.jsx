import React, { useEffect, useRef, useState } from 'react';
import { Slider } from '@mui/material';
import { AiFillAudio } from "react-icons/ai";
import { MdAudiotrack } from "react-icons/md";
import { FaHashtag } from "react-icons/fa";
import { motion, AnimatePresence } from 'framer-motion';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import ReactSelect from 'react-select';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import DurationSliderCard from './DurationSliderCard';
import UseTitle from '../../../../Utility/UseTitle/UseTitle';
import {Popover} from '@mui/material';
import { Link } from 'react-router-dom';





export default function AiWorkFlowAgentEditSetup() {

const [anchorEl, setAnchorEl] = useState(null);
const handleClick = (event) => {
  setAnchorEl(event.currentTarget);
};

const handleClose = () => {
  setAnchorEl(null);
};

const open = Boolean(anchorEl);
const id = open ? 'custom-popover' : undefined;

const [selectedOption, setSelectedOption] = useState(null);
const options = [
  { value: 'shimmer', label: 'Shimmer' },
  { value: 'nova', label: 'Nova' },
  { value: 'echo', label: 'Echo ' },
];






  const [activeTab, setActiveTab] = useState('basic');
  const [age, setAge] = React.useState('');
  const [value, setValue] = useState(45); // default slider value

  const handleSliderChange = (e, newValue) => {
    setValue(newValue);
  };

  const handleChange = (event) => {
    setAge(event.target.value);
  };


  const tabs = [
    { id: 'basic', label: 'Basic', disabled: false },
    { id: 'modal', label: 'Modal Settings', disabled: false },
    { id: 'dispatch', label: 'Dispatch Settings', disabled: false },
    { id: 'privacy', label: 'Privacy', disabled: false },
    { id: 'call', label: 'Call Timeout settings', disabled: false },
    { id: 'speaking', label: 'Stop Speaking Plan', disabled: false },
  ];


 const content = {
    basic: (
          <div className="row">
            <div className="col-4 mt-2">
                <label htmlFor="AgentName" className='ft-14 text-dark'>Agent Name<span className='text-danger'>*</span></label>
                    <Box component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '100%' } }}
                        noValidate autoComplete="off">
                        <div>
                            <TextField
                            label="Agent Name"
                            id="outlined-size-small"
                            size="small"/>
                        </div>
                    </Box>
            </div>
            <div className="col-4 mt-2">
                <label htmlFor="AgentName" className='ft-14 block text-dark'>Voice<span className='text-danger'>*</span></label>
                <ReactSelect
                    value={selectedOption}
                    onChange={setSelectedOption}
                    options={options}
                    placeholder="Search or select..."
                    isSearchable={true}
                    styles={{
                        control: (provided) => ({
                        ...provided,
                        padding: '4px',
                        marginTop:"7px",       // vertical padding inside select box
                        minHeight: '30px',    // optional: taller box
                        }),
                        valueContainer: (provided) => ({
                        ...provided,
                        padding: '6px 12px',  // left-right padding inside the value area
                        }),
                    }}
                    />
                </div>
                

            <div className="col-4 mt-2">
                <label htmlFor="AgentName" className='ft-14 text-dark'>Languages<span className='text-danger'>*</span></label>
                <FormControl fullWidth sx={{ m: 1, }} size="small">
                    <InputLabel id="demo-select-small-label">Select</InputLabel>
                    <Select
                        className='w-[100%]'
                        labelId="demo-select-small-label"
                        id="demo-select-small"
                        value={age}
                        label="Age"
                        onChange={handleChange}>
                        <MenuItem value="">
                        <em>None</em>
                        </MenuItem>
                        <MenuItem value={10}>English</MenuItem>
                        <MenuItem value={20}>Spanish</MenuItem>
                    </Select>
                </FormControl>
                </div>
                <div className="col mt-3">
                      <div className='flex justify-between items-center'>  
                        <label htmlFor="" className='ft-14 text-dark mb-0'>Prompt<span className='text-danger'>*</span></label>
                        <button aria-describedby={id} onClick={handleClick} className="mb-2 btn-info btn btn-sm" >
                        <i className="ri-ai-generate"></i> Generate
                        </button>
                    </div>
                        <textarea className="form-control" id="exampleFormControlTextarea1" rows="6" placeholder=' second text asdfasdfasdf &#10; adsfasdfadsf &#10; ljpojqnp[adafsdf'>
                    </textarea>
                          <Popover id={id} open={open} anchorEl={anchorEl} onClose={handleClose} 
                        anchorOrigin={{vertical: 'left',horizontal: 'left',}}
                        transformOrigin={{vertical: 'bottom',horizontal: 'center',}}>
                            <div className="card mb-0 rounded-lg shadow-md bg-white border border-gray-200">
                              <div className="card-header bg-gray-100 px-4 py-3 border-b border-gray-300">
                                <h2 className="text-lg font-semibold mb-0 text-gray-800">AI Prompt Generator</h2>
                                <p className="text-[13px] text-gray-500">Enter your query below to generate AI-powered suggestions</p>
                              </div>

                              <div className="card-body px-4 py-3">
                                <input 
                                  type="text" 
                                  placeholder="Type your prompt..." 
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                              </div>

                              <div className="card-footer px-4 py-3 border-t border-gray-300 text-right">
                                <button className="bg-green-600 hover:bg-green-700 text-[12px] text-white font-normal px-3 py-2 rounded-md">
                                  <i className="ri-magic-line mr-1"></i> Generate
                                </button>
                              </div>
                            </div>
                           </Popover>
                </div>
            </div>
    ),
    modal: (
      <div className="row">
            <div className="col-6">
                <label htmlFor="AgentName" className='ft-14 text-dark'>Provider<span className='text-danger'>*</span></label>
                    <FormControl fullWidth sx={{ m: 1, }} size="small">
                            <InputLabel id="demo-select-small-label">Select</InputLabel>
                            <Select
                                className='w-[100%]'
                                labelId="demo-select-small-label"
                                id="demo-select-small"
                                value={age}
                                label="Age"
                                onChange={handleChange}>
                                <MenuItem value="">
                                <em>None</em>
                                </MenuItem>
                                <MenuItem value={10}>OpenAI</MenuItem>
                                <MenuItem value={20}>Google</MenuItem>
                            </Select>
                    </FormControl>
            </div>
            <div className="col-6">
                <label htmlFor="AgentName" className='ft-14 text-dark'>Model<span className='text-danger'>*</span></label>
                    <FormControl fullWidth sx={{ m: 1, }} size="small">
                        <InputLabel id="demo-select-small-label">Select</InputLabel>
                        <Select
                            className='w-[100%]'
                            labelId="demo-select-small-label"
                            id="demo-select-small"
                            value={age}
                            label="Age"
                            onChange={handleChange}>
                            <MenuItem value="">
                            <em>None</em>
                            </MenuItem>
                            <MenuItem value={10}>gpt-4o</MenuItem>
                            <MenuItem value={20}>gpt-4</MenuItem>
                        </Select>
                    </FormControl>
            </div>

            </div>
    ),
    dispatch: (
      <div className="row">
        <div className="col-4">
            <label htmlFor="AgentName" className='ft-14 text-dark mb-[5px]'>Timezone<span className='text-danger'>*</span></label>
                <FormControl fullWidth sx={{ m: 1, }} size="small">
                        <InputLabel id="demo-select-small-label">Select</InputLabel>
                        <Select
                            className='w-[100%]'
                            labelId="demo-select-small-label"
                            id="demo-select-small"
                            value={age}
                            label="Age"
                            onChange={handleChange}>
                            <MenuItem value="">
                            <em>None</em>
                            </MenuItem>
                            <MenuItem value={10}>America/New_York</MenuItem>
                            <MenuItem value={20}>America/Los_Angeles</MenuItem>
                        </Select>
                </FormControl>
        </div>
        <div className="col-4 mt-1">
            <label htmlFor="AgentName" className='ft-14 text-dark'>Start Time<span className='text-danger'>*</span></label>
                <LocalizationProvider dateAdapter={AdapterDayjs} className="pt-0">
                    <DemoContainer components={['DateTimePicker']}>
                        <DateTimePicker
                        label="Select date & Time"
                        slotProps={{
                            textField: {
                            InputProps: {
                                sx: {
                                py: 0.5,
                                fontSize: 12,   // Optional smaller text
                                },
                            },
                            size: 'small',     // Optional: smaller TextField
                            },
                        }}
                        />
                    </DemoContainer>
                    </LocalizationProvider>
                </div>

            <div className='col-4 mt-3'>
                <label htmlFor="AgentName" className='ft-14 text-dark'>From Number<span className='text-danger'>*</span></label>
                <Box component="form" sx={{ '& .MuiTextField-root': { m: 1, width: '100%' } }}
                    noValidate autoComplete="off">
                    <div>
                        <TextField
                        label="Form Number"
                        id="outlined-size-small"
                        size="small"/>
                    </div>
                </Box>
            </div>
        </div>
    ),
       privacy: (
      <div>
       <div className='px-3  grid grid-cols-12 items-center gap-3 pb-3'>
            <div className='col-span-1'>
                <div className=''>
                    <AiFillAudio className='text-[40px] text-[#0a91d5]'/>  
                </div>
                </div>
                <div className='col-span-9'>
                    <h2 className='text-[18px]'>Audio Recording</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam  tempore ipsam recusandae neque culpa illo, placeat magnam cum accusantium voluptates.</p>
                </div>
                <div className='col-span-2'>
                    <label className="inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultValue className="sr-only peer" defaultChecked />
                    <div className="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600" />
                    </label>
            </div>
            </div>
            <hr />
            <div className='pt-3 px-3  grid grid-cols-12 items-center gap-3 pb-0'>
                <div className='col-span-1'>
                    <div className=''>
                        <MdAudiotrack className='text-[40px] text-[#0a91d5]'/>
                    </div>
                </div>
                <div className='col-span-9'>
                    <h2 className='text-[18px]'>Audio Recording Format</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam  tempore ipsam recusandae neque culpa illo, placeat magnam cum accusantium voluptates.</p>
                </div>
                <div className='col-span-2'>
                    <FormControl fullWidth sx={{ m: 1, }} size="small">
                            <InputLabel id="demo-select-small-label">Select</InputLabel>
                            <Select
                                className='w-[100%]'
                                labelId="demo-select-small-label"
                                id="demo-select-small"
                                value={age}
                                label="Age"
                                onChange={handleChange}>
                                <MenuItem value=""><em>None</em></MenuItem>
                                <MenuItem value={10}>WAV(.MP3)</MenuItem>
                                <MenuItem value={20}>AAC (.M4a)</MenuItem>
                                <MenuItem value={20}>OGG (.ogg)</MenuItem>
                            </Select>
                        </FormControl>
                </div>
            </div>
      </div>
    ),    
    call:(
      <div>
        <div className="space-y-4">
            <DurationSliderCard
                title="Silence Timeout"
                description="This is for controlling the max allowed duration."
                min={10}
                max={600}
                defaultValue={60}
                icon="ri-timer-flash-line"/>
            <DurationSliderCard
                title="Maximum Duration"
                description="Specify timeout in seconds."
                min={5}
                max={120}
                defaultValue={30}
                icon="ri-time-line"/>
        </div>
    </div>
    ),
    speaking:(
        <div className="space-y-4">
             <DurationSliderCard
                title="Number of words"
                description="This is for controlling the max allowed duration."
                min={10}
                max={600}
                defaultValue={60}
                icon="ri-timer-flash-line"/>
            <DurationSliderCard
                title="Voice seconds"
                description="Specify timeout in seconds."
                min={5}
                max={120}
                defaultValue={30}
                icon="ri-time-line"/>
            <DurationSliderCard
                title="Back off seconds"
                description="Delay between retries."
                min={1}
                max={30}
                defaultValue={5}
                icon="ri-loop-right-line"/>
        </div>
    )

  };






  return (
    <>
    <UseTitle formattedTitle="Ai Workflow Agent Add Setup | Ai Workflow Agent" />    <div className="main-content">
      <div className="page-content pb-[35px]">
        <div className="container-fluid mt-2">
          <div className="row mt-2">
            <div className="col-auto ms-auto">
              <Link className="ft-13 btn btn-danger btn-danger-new btn-padding me-1" to="/admin/ai-workflow-agent/setup">Back to Setup</Link>
              </div>
              </div>
          <div className="mx-auto px-2 py-2">
            {/* Tab Buttons with animation */}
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

            {/* Animated Content */}
            <div className="relative min-h-[150px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className=" w-full bg-white border px-3 pt-2 pb-3 rounded shadow"
                >
                  {content[activeTab]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
                <div className="flex justify-end">
                        <Link className="bg-primary-new hover:bg-blue-700 text-white font-normal py-2 px-4 rounded shadow-md">
                                   <i className="ri-refresh-line text-white"></i> Update
                        </Link>
              </div>
        </div>
      </div>
    </div>
    </>

  );
}
