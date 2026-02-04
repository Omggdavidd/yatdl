package com.example.rfae.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api")
public class StatusController {

    private static class CsvData {
        String[] headers;
        List<String[]> rows;
        CsvData(String[] headers, List<String[]> rows) {
            this.headers = headers;
            this.rows = rows;
        }
    }
    
    private CsvData readCsvLines(String path) {
        List<String[]> rows = new ArrayList<>();
        String[] headers = new String[0];
        try (BufferedReader br = new BufferedReader(new InputStreamReader(getClassResourceAsStream(path)))) {
            String headerLine = br.readLine();
            if (headerLine == null) return new CsvData(headers, rows);
            headers = headerLine.split(",", -1);

            String line;
            while ((line = br.readLine()) != null) {
                int commaCount = line.length() - line.replace(",", "").length();
                if (commaCount > headers.length - 1) continue;
                String[] fields = line.split(",", -1);
                rows.add(fields);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new CsvData(headers, rows);
    }
    
    private Map<String, String[]> getPruidMap() {
        Map<String, String[]> pruidMap = new HashMap<>();
        pruidMap.put("10", new String[]{"NL", "Newfoundland and Labrador"});
        pruidMap.put("11", new String[]{"PE", "Prince Edward Island"});
        pruidMap.put("12", new String[]{"NS", "Nova Scotia"});
        pruidMap.put("13", new String[]{"NB", "New Brunswick"});
        pruidMap.put("24", new String[]{"QC", "Quebec"});
        pruidMap.put("35", new String[]{"ON", "Ontario"});
        pruidMap.put("46", new String[]{"MB", "Manitoba"});
        pruidMap.put("47", new String[]{"SK", "Saskatchewan"});
        pruidMap.put("48", new String[]{"AB", "Alberta"});
        pruidMap.put("59", new String[]{"BC", "British Columbia"});
        pruidMap.put("60", new String[]{"YT", "Yukon"});
        pruidMap.put("61", new String[]{"NT", "Northwest Territories"});
        pruidMap.put("62", new String[]{"NU", "Nunavut"});
        return pruidMap;
    }

    @GetMapping("/locations")
    public List<Map<String, String>> getLocations() {
        List<Map<String, String>> locations = new ArrayList<>();
        try {

            CsvData csv = readCsvLines("/ODRSF.csv");
            String[] headers = csv.headers;

            for (String[] fields : csv.rows) {
                Map<String, String> entry = new HashMap<>();
                for (int i = 0; i < headers.length && i < fields.length; i++) {
                    entry.put(headers[i].trim(), fields[i].trim());
                }
                try {
                    Double.parseDouble(entry.get("Latitude"));
                    Double.parseDouble(entry.get("Longitude"));
                    locations.add(entry);
                } catch (NumberFormatException e) {

                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
        return locations;
    }

    @GetMapping("/provinces/counts-from-csv")
    public List<Map<String, Object>> getCountsByProvinceFromCsv(@org.springframework.web.bind.annotation.RequestParam(value = "type", required = false) String type) {
        Map<String, Integer> counts = new HashMap<>();
        Map<String, String[]> pruidMap = getPruidMap();

        CsvData csv = readCsvLines("/ODRSF.csv");
        String[] headers = csv.headers;

        int provIdx = -1, latIdx = -1, lonIdx = -1, typeIdx = -1;
        for (int i = 0; i < headers.length; i++) {
            String h = headers[i].trim();
            if (h.equalsIgnoreCase("Prov_Terr") || h.equalsIgnoreCase("Prov") || h.equalsIgnoreCase("Province") || h.equalsIgnoreCase("PR_UID")) provIdx = i;
            if (h.equalsIgnoreCase("Latitude")) latIdx = i;
            if (h.equalsIgnoreCase("Longitude")) lonIdx = i;
            if (h.equalsIgnoreCase("ODRSF_facility_type") || h.equalsIgnoreCase("ODRSF_facility_t") || h.equalsIgnoreCase("Facility_Type") || h.equalsIgnoreCase("Source_Facility_Type")) typeIdx = i;
        }

        for (String[] fields : csv.rows) {
            // validate lat/lon if present
            if (latIdx >= 0 && lonIdx >= 0) {
                try {
                    Double.parseDouble(fields[latIdx]);
                    Double.parseDouble(fields[lonIdx]);
                } catch (Exception e) {
                    continue;
                }
            }

            // filter by facility type
            if (type != null && !type.isEmpty() && typeIdx >= 0 && typeIdx < fields.length) {
                String ft = fields[typeIdx].trim();
                if (!ft.equalsIgnoreCase(type)) continue;
            }

            String prov = "";
            if (provIdx >= 0 && provIdx < fields.length) prov = fields[provIdx].trim();
            if (prov.isEmpty()) continue;

            String provKey = prov;
            if (prov.matches("^\\d+$") && pruidMap.containsKey(prov)) {
                provKey = pruidMap.get(prov)[0];
            }
            provKey = provKey.toUpperCase();
            counts.put(provKey, counts.getOrDefault(provKey, 0) + 1);

        }

        List<Map<String, Object>> out = new ArrayList<>();
        counts.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                .forEach(en -> {
                    Map<String, Object> m = new HashMap<>();
                    String key = en.getKey();
                    String name = key;
                    for (Map.Entry<String, String[]> e : pruidMap.entrySet()) {
                        if (e.getValue()[0].equalsIgnoreCase(key)) {
                            name = e.getValue()[1];
                            break;
                        }
                    }
                    m.put("code", key);
                    m.put("name", name);
                    m.put("count", en.getValue());
                    out.add(m);
                });

        return out;
    }


    @GetMapping("/status")
    public Map<String, String> status() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("application", "RFAE - Recreational Facility Access & Equity (Canada-wide) ");
        response.put("message", "Backend is running successfully");
        return response;
    }

    @GetMapping("/info")
    public Map<String, String> info() {
        Map<String, String> response = new HashMap<>();
        response.put("name", "RFAE");
        response.put("description", "Recreational Facility Access & Equity Application");
        response.put("version", "1.0.0-placeholder");
        response.put("status", "In Development");
        return response;
    }

    protected InputStream getClassResourceAsStream(String path) {
        return getClass().getResourceAsStream(path);
    }

}

