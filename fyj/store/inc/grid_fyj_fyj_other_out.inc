config.eventcfg = {
    revokeOrder: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            var endcall = function (data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_other_out&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) {
                params += '&keyid=' + records[i].get('fyj_other_out__fyj_out_id');
                var auditing = records[i].get('fyj_other_out__fyj_auditing');
                if (auditing != '3') {
                    JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
                    return;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    createPickApply: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records))
            return;
        var fyj_out_id = records[0].get('fyj_other_out__fyj_out_id');
        var endcall = function (data) {
            var nodeId = 'fyj_product_pick_apply';
            var pageParam = {
                pageType: 'form',
                whereSql: 'fyj_src_id = ?',
                whereValue: fyj_out_id,
                whereType: "string",
                showType: 'grid'
            };
            Jxstar.createNode(nodeId, pageParam);
        };
        //发送请求
        var params = 'funid=fyj_other_out&eventcode=createPickApply&keyid=' + fyj_out_id;
        var auditing = records[0].get('fyj_other_out__fyj_auditing');
        if (auditing != '1' && auditing != '3') {
            JxHint.alert(jx.project.tip30); //该单据未提交，不能执行
            return;
        }
        Request.postRequest(params, endcall);
    },
    showPickApply: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records))
            return;
        var out_id = records[0].get('fyj_other_out__fyj_out_id');
        var nodeId = 'fyj_product_pick_apply';
        var pageParam = {
            pageType: 'form',
            whereSql: 'fyj_src_id = ?',
            whereValue: out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPick: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records))
            return;
        var out_id = records[0].get('fyj_other_out__fyj_out_id');
        var nodeId = 'fyj_product_pick';
        var pageParam = {
            pageType: 'form',
            whereSql: 'fyj_src_id = ?',
            whereValue: out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPickOut: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records))
            return;
        var out_id = records[0].get('fyj_other_out__fyj_out_id');
        var nodeId = 'fyj_product_pick_out';
        var pageParam = {
            pageType: 'form',
            whereSql: 'fyj_src_id = ?',
            whereValue: out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
	startSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_other_out_det&key_name=fyj_out_id&location_name=fyj_location_id&control_type=1';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_other_out__fyj_out_id');
		}
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_other_out_det&key_name=fyj_out_id&location_name=fyj_location_id&control_type=2';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_other_out__fyj_out_id');
		}
        Request.postRequest(params, null);
    }
}
