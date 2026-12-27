# Nocturne Laundry Card

An animated washer and dryer card for Home Assistant, with light and dark looks. No other cards needed.

![Dark](images/dark.png)

![Light](images/light.png)

## Install

**HACS**

1. In HACS, open the menu and choose **Custom repositories**.
2. Paste `https://github.com/chrisdfw/nocturne-laundry-card` and pick the type **Dashboard**.
3. Install **Nocturne Laundry Card** and reload your browser.

**By hand**

1. Download [`nocturne-laundry-card.js`](nocturne-laundry-card.js) and copy it to `config/www/`.
2. Go to **Settings > Dashboards > Resources** and add `/local/nocturne-laundry-card.js` as a **JavaScript module**.
3. Reload your browser.

Then edit a dashboard, choose **Add card** and search for **Nocturne Washer and Dryer**. You can set it up without code.

## Options

```yaml
type: custom:nocturne-laundry-card
washer: sensor.washer_status
washer_remaining: sensor.washer_remaining_time
washer_total: sensor.washer_total_time
dryer: sensor.dryer_status
dryer_remaining: sensor.dryer_remaining_time
dryer_total: sensor.dryer_total_time
light: light.laundry
temperature: sensor.laundry_temperature
sensors:
  - entity: binary_sensor.laundry_leak
    name: Floor
```

| Option | Default | What it does |
| --- | --- | --- |
| `washer`, `dryer` | at least one | Status sensor. With only one, one machine is drawn |
| `washer_remaining`, `dryer_remaining` | none | Finish time, or time left (`0:42:10`, or a number in seconds, minutes or hours) |
| `washer_total`, `dryer_total` | none | Cycle length. Needed for the progress bar |
| `washer_name`, `dryer_name` | Washer, Dryer | Names on the card |
| `name` | Laundry | Title |
| `light`, `light_name` | none | Adds a light button, and lights up the picture |
| `temperature` | none | Shown in the corner |
| `sensors` | none | Extra readings, such as a leak or motion sensor |
| `appearance` | `auto` | `auto`, `light` or `dark` |

The drums move while a machine runs. Yellow means paused, green means done and red means an error.

The status names come from LG ThinQ appliances (`running`, `rinsing`, `spinning`, `end`, `power_off` and so on). Common words such as `off`, `idle`, `finished` and `complete` also work. Any other word is treated as running.

## See also

[Nocturne Thermostat Card](https://github.com/chrisdfw/nocturne-thermostat-card), a matching card.

## License

[MIT](LICENSE)
