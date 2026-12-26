# C180 guide

An interactive owner's manual for the Mercedes-Benz W204 C180 Kompressor with
the AMG sport package. Explore the car part by part in 3D, and keep its service
history, issues, tasks and costs linked to those parts.

It starts empty, so anyone with this car can use it for their own. The interface
comes in English and Turkish.

![Pistons highlighted inside the see-through engine block](docs/screenshots/pistons.jpg)

| Planetary gear sets | Supercharger |
| --- | --- |
| ![Planetary gear sets inside the see-through gearbox](docs/screenshots/planetary-gears.jpg) | ![Supercharger rotors and drive belt](docs/screenshots/supercharger.jpg) |
| **Timing chain** | **Thermostat** |
| ![Timing chain around the crank and cam sprockets](docs/screenshots/timing-chain.jpg) | ![Thermostat with a linked issue and task](docs/screenshots/thermostat.jpg) |

The records in the screenshots are made up.

## What it does

- **Parts guide:** 88 parts in 12 systems. Each one says what it does, how it
  fails and what has been done to it on your car.
- **X-ray:** see through the body and zoom in on any part, isolate a system, or
  colour the parts by status.
- **Moving close-ups:** engine, gearbox, brakes and suspension, cooling, and
  exhaust. Run them, take them apart, and follow the air, oil, coolant and power.
- **Records:** services, issues, tasks, costs and price notes, each linked to
  the parts it concerns.
- **Service brief:** a printable summary of open issues for the workshop.
- **Backup:** download all records as a JSON file and restore them later.

## Getting started

You need Node.js 22 and pnpm.

```bash
git clone https://github.com/gorkemozkan/amg.git
cd amg
pnpm install
pnpm dev
```

Open http://localhost:3000. On the first visit you can:

- enter your car's details (**Add your car**) and its mileage
  (**Enter mileage**),
- look around with made-up records (**Try example records**), or
- restore a backup from the **Backup** menu at the bottom left.

To clear the made-up records, choose **Delete all records** in the same menu.

The app opens in your browser's language. You can switch it at the bottom left.
Your own records stay in the language you wrote them in.

### Your data

Records stay in your browser's local storage. There is no account and no server
database. Clearing the browser's data deletes them, so download a backup now and
then. Backups contain your plate and VIN: do not commit them. The default backup
file name and the `private/` folder are already in `.gitignore`.
