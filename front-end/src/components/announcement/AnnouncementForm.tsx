import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

type Props = {
  open: boolean;
  isEditMode: boolean;
  formData: { title: string; content: string; photo: File | null };
  setFormData: React.Dispatch<
    React.SetStateAction<{ title: string; content: string; photo: File | null }>
  >;
  onClose: () => void;
  onSubmit: () => void;
};

export default function AnnouncementForm({
  open,
  isEditMode,
  formData,
  setFormData,
  onClose,
  onSubmit,
}: Props): JSX.Element {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isEditMode ? "Edit" : "Create"} Announcement</DialogTitle>
      <DialogContent>
        <TextField
          label="Title"
          fullWidth
          margin="normal"
          value={formData.title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <TextField
          label="Content"
          fullWidth
          margin="normal"
          multiline
          minRows={3}
          value={formData.content}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, content: e.target.value }))
          }
        />
        <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
          Upload Image
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                photo: e.target.files?.[0] || null,
              }))
            }
          />
        </Button>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onSubmit} variant="contained">
          {isEditMode ? "Update" : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
