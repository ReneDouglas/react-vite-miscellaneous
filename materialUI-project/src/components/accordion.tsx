import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import BasicTable from './data-table';

export default function AccordionExpandIcon() {
  return (
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDownwardIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">Data Table</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <BasicTable />
        </AccordionDetails>
      </Accordion>
  );
}
