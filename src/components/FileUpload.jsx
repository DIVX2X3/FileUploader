import React, { useEffect, useState } from "react";
import "./FileUpload.css";

import { RiContactsBookUploadFill } from "react-icons/ri";
import { FaFileAlt, FaWindowClose } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";


// Simulates a file upload
const simulateUpload = (progressCallback) => {
    let progress = 0;

    const interval = setInterval(() => {
        progress += 10;

        progressCallback(progress);

        if (progress >= 100) {
            clearInterval(interval);
        }
    }, 500);

    return interval;
};


const FileUpload = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [progress, setProgress] = useState(0);
    const [uploadStatus, setUploadStatus] = useState("select");


    // Handle upload progress
    useEffect(() => {
        if (uploadStatus !== "uploading") {
            return;
        }

        const interval = simulateUpload(setProgress);

        const timeout = setTimeout(() => {
            setUploadStatus("done");
        }, 5000);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [uploadStatus]);


    // Handle upload button
    const handleUploading = () => {
        if (uploadStatus === "done") {
            setSelectedFile(null);
            setProgress(0);
            setUploadStatus("select");
            return;
        }

        setUploadStatus("uploading");
    };


    // Handle file selection
    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setSelectedFile(file);
            setProgress(0);
            setUploadStatus("select");
        }
    };


    return (
        <div className="main-container">

            {/* Hidden file input */}
            <input
                type="file"
                onChange={handleFileChange}
                style={{ display: "none" }}
            />


            {/* Upload file button */}
            {!selectedFile && (
                <button
                    className="file-btn"
                    onClick={() =>
                        document
                            .querySelector('input[type="file"]')
                            .click()
                    }
                >
                    <span className="upload-icon">
                        <RiContactsBookUploadFill />
                        Upload your file
                    </span>
                </button>
            )}


            {/* Selected file card */}
            {selectedFile && (
                <>
                    <div className="file-card">

                        {/* File icon */}
                        <span className="file-icon">
                            <FaFileAlt />
                        </span>


                        {/* File information */}
                        <div className="file-info">

                            <h6>{selectedFile.name}</h6>

                            {/* Progress bar */}
                            <div className="progress-bg">
                                <div
                                    className="progress"
                                    style={{
                                        width: `${progress}%`
                                    }}
                                ></div>
                            </div>

                        </div>


                        {/* Status icon / percentage */}
                        {uploadStatus === "select" ? (
                            <button
                                onClick={() => {
                                    setSelectedFile(null);
                                    setProgress(0);
                                }}
                            >
                                <span className="close-icon">
                                    <FaWindowClose />
                                </span>
                            </button>
                        ) : (
                            <div className="check-circle">

                                {uploadStatus === "uploading" ? (
                                    `${progress}%`
                                ) : uploadStatus === "done" ? (
                                    <span
                                        className="done-icon"
                                        style={{
                                            fontSize: "20px"
                                        }}
                                    >
                                        <SiTicktick />
                                    </span>
                                ) : null}

                            </div>
                        )}

                    </div>


                    {/* Upload / Done button */}
                    <button
                        className="upload-btn"
                        onClick={handleUploading}
                    >
                        {uploadStatus === "done"
                            ? "Done"
                            : "Upload"}
                    </button>
                </>
            )}

        </div>
    );
};


export default FileUpload;