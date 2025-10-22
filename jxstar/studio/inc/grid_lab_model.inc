config.initpage = function (gridNode) {
    var event = gridNode.event;
    var grid = gridNode.page;
    grid.on('beforeedit', function (e) {
        var fyj_is_default = e.record.get('lab_model__fyj_is_default');
        if (e.field == 'sys_user__user_code') {
            if (userid.length > 0)
                return false;
        }
        if (fyj_is_default == '1') {
            
            if (e.field != 'lab_model__model_state'&&e.field != 'lab_model__is_write_rfid') {
                return false;
            }
            
        }
    });
}