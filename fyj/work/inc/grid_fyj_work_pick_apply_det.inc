config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    var form = JxUtil.getParentForm(grid);
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_work_pick_apply_det__fyj_apply_num') {
            var fyj_apply_num = e.record.get('fyj_work_pick_apply_det__fyj_apply_num'); //出库数量
            if (parseFloat(fyj_apply_num) <= 0) {
                JxHint.alert(jx.project.tip49); //出库数量填写有误
                e.record.set('fyj_work_pick_apply_det__fyj_apply_num', ''); //出库数量
                return false;
            } else {
                e.record.set('fyj_work_pick_apply_det__fyj_not_num', fyj_apply_num);
            }
        }
    });
};
config.eventcfg = {
    dataImportParam: function (srcNodeId) {
		var pform = JxUtil.getParentForm(this.grid);
		var fyj_work_id = pform.get('fyj_work_pick_apply__fyj_work_id');
        var options = {
            whereSql: 'fyj_work_order_pick.fyj_work_id = ?',
            whereValue: fyj_work_id,
            whereType: 'string'
        };
        return options;
    }
}
