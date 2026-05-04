function fetch_property_server() {

    $url = "https://www.realestate.com.au/buy/in-donnybrook,+vic+3064/list-1";

    $node = "D:\\Program Files\\nodejs\\node.exe";
    $script = get_template_directory() . "\\assets\\js\\scraper.js";

    // escape paths properly
    $node = escapeshellarg($node);
    $script = escapeshellarg($script);
    $url = escapeshellarg($url);

    // build command
    $command = "$node $script $url";
    $output = shell_exec($command);
    pr($output);
    if (!$output) {
        wp_send_json_error(['message' => 'Scraper failed']);
    }

    $data = json_decode($output, true);

    wp_send_json_success($data);
}
