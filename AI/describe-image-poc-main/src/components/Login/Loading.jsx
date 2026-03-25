import Typography from "@mui/material/Typography";

export const Loading = () => {
  return (
    <>
      <div className="text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden"></span>
        </div>
      </div>
      <Typography variant="h6">Verifying...</Typography>
    </>
  );
};
