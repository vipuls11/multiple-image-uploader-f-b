import {
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  CardMedia,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import CollectionsIcon from "@mui/icons-material/Collections";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import axios from "axios";
import { useEffect, useState } from "react";

function ShowALLImages({ refreshKey = 0 }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        setMessage("");
        setError("");

        const res = await axios.get("http://localhost:9000/api/images/uploads");
        const allImages = res.data.data.flatMap((item) => item.images);

        setImages(allImages);
        setVisibleCount(8);
        setMessage(res.data.message || "Images fetched successfully.");
        setTimeout(() => setMessage(""), 1600);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [refreshKey]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  return (
    <Paper elevation={0} className="galleryPanel">
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
      >
        <Stack direction="row" spacing={1.25} alignItems="center">
          <Box className="sectionIcon">
            <CollectionsIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontSize: { xs: 26, md: 32 } }}>
              Image Gallery
            </Typography>
            <Typography color="text.secondary">
              {images.length ? `${images.length} uploaded images` : "Your uploads will appear here"}
            </Typography>
          </Box>
        </Stack>

        {loading && (
          <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
            <CircularProgress size={20} />
            <Typography variant="body2">Loading</Typography>
          </Stack>
        )}
      </Stack>

      {(message || error) && !loading && (
        <Alert severity={error ? "error" : "success"} sx={{ mt: 3 }}>
          {error || message}
        </Alert>
      )}

      {!loading && !images.length && !error && (
        <Box className="emptyState">
          <PhotoLibraryIcon color="primary" sx={{ fontSize: 54 }} />
          <Typography variant="h6">No images yet</Typography>
          <Typography color="text.secondary">
            Upload a few files above and your gallery will refresh automatically.
          </Typography>
        </Box>
      )}

      {images.length > 0 && (
        <Box className="imageGrid">
          {images.slice(0, visibleCount).map((img, index) => (
            <Card className="imageCard" elevation={0} key={img._id || img.url || index}>
              <CardActionArea href={img.url} target="_blank" rel="noreferrer">
                <CardMedia component="img" image={img.url} alt="uploaded" />
              </CardActionArea>
            </Card>
          ))}
        </Box>
      )}
      {visibleCount < images.length && (
        <Stack alignItems="center" justifyContent="center" sx={{ mt: 3 }}>
          <Button
          sx={{width:"fit-content"}}
            onClick={handleLoadMore}
            variant="outlined"
            size="large"
            endIcon={<ExpandMoreIcon />}
          >
            Show More
          </Button>
        </Stack>
      )}
    </Paper>
  );
}

export default ShowALLImages;
