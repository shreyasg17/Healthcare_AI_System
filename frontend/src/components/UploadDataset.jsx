import { useState } from "react";
import axios from "axios";

function UploadDataset() {

    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");

    const handleUpload = async () => {

        if (!file) {
            setMessage("Please select a CSV file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {

            await axios.post(
                "http://127.0.0.1:8000/upload",
                formData
            );

            setMessage("Dataset uploaded successfully!");

        } catch (error) {

            setMessage("Upload failed.");
        }
    };

    return (
        <div className="card">

            <h2>Upload Dataset</h2>

            <br />

            <input
                type="file"
                accept=".csv"
                onChange={(e) =>
                    setFile(e.target.files[0])
                }
            />

            <br />
            <br />

            <button onClick={handleUpload}>
                Upload CSV
            </button>

            <p>{message}</p>

        </div>
    );
}

export default UploadDataset;