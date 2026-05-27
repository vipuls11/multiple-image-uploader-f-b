import {
  Alert,
  Box,
  Button,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ImageIcon from "@mui/icons-material/Image";
import axios from "axios";
import { useEffect, useMemo, useRef, useState } from "react";

function UploadForm({ onUploaded }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef();

  const previews = useMemo(
    () =>
      images.map((image) => ({
        file: image,
        url: URL.createObjectURL(image),
      })),
    [images],
  );

  useEffect(() => {
    return () => {
      previews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [previews]);

  const handleChange = (e) => {
    setImages(Array.from(e.target.files || []));
    setMessage("");
    setError("");
  };

  const handleUpload = async () => {
    if (!images.length) {
      setError("Please choose at least one image first.");
      return;
    }

    const formData = new FormData();
    images.forEach((image) => formData.append("images", image));

    try {
      setLoading(true);
      setMessage("");
      setError("");

      await axios.post("http://localhost:9000/api/images/upload", formData);

      fileInputRef.current.value = "";
      setImages([]);
      setMessage("Images uploaded successfully.");
      onUploaded?.();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={0} className="uploadPanel">
      {loading && <LinearProgress className="topProgress" />}

      <Stack
        width="100%"
        direction={{ xs: "column", md: "row" }}
        spacing={3}
        alignItems={{ xs: "stretch", md: "center" }}
        sx={{justifyContent:"space-between", alignItems:"center"}}
      >
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <AddPhotoAlternateIcon color="primary" />
            <Typography variant="h4" sx={{ fontSize: { xs: 26, md: 32 } }}>
              Upload Images
            </Typography>
          </Stack>
          <Typography color="text.secondary">
            Select multiple images, preview them instantly, then send them to
            your gallery.
          </Typography>
        </Stack>

        <Stack width="100%" direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{alignItems:"center"}}>
          <Button
            component="label"
            variant="outlined"
            size="large"
            startIcon={<ImageIcon />}
            disabled={loading}
              sx={{
                height: 50,
                fontSize: "16px",
                borderRadius: "12px",
              }}
          >
            Choose Files
            <input
              hidden
              type="file"
              multiple
              accept="image/*"
              ref={fileInputRef}
              onChange={handleChange}
            
            />
          </Button>
          <Button
            variant="contained"
            size="large"
            startIcon={<CloudUploadIcon />}
            onClick={handleUpload}
            sx={{
              height: 50,
              fontSize: "16px",
              borderRadius: "12px",
            }}
            disabled={loading || !images.length}
          >
            {loading ? "Uploading..." : "Upload"}
          </Button>
        </Stack>
      </Stack>

      {(message || error) && (
        <Alert severity={error ? "error" : "success"} sx={{ mt: 3 }}>
          {error || message}
        </Alert>
      )}

      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
        useFlexGap
        sx={{ mt: 3 }}
      >
        <Chip
          color={images.length ? "primary" : "default"}
          label={`${images.length} selected`}
        />
        {images.slice(0, 4).map((image) => (
          <Chip key={`${image.name}-${image.size}`} label={image.name} />
        ))}
        {images.length > 4 && <Chip label={`+${images.length - 4} more`} />}
      </Stack>

      {previews.length > 0 && (
        <Box className="previewGrid">
          {previews.map((preview) => (
            <Box
              className="previewTile"
              key={`${preview.file.name}-${preview.url}`}
            >
              <img src={preview.url} alt={preview.file.name} />
            </Box>
          ))}
        </Box>
      )}
    </Paper>
  );
}

export default UploadForm;
