config.eventcfg = {
    revokeOrder: function (data) {
        var self = this;
        var form = this.form
            var keyid = form.get('fyj_other_out__fyj_out_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_other_out__fyj_auditing');
        if (auditing != '3') {
            JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
            return;
        }
        var hdcall = function () {
            var endcall = function (data) {
                record.set("fyj_other_out__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_other_out&eventcode=revokeOrder&keyid=' + keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    startSound: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_other_out__fyj_out_id');
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_other_out_det&key_name=fyj_out_id&location_name=fyj_location_id&control_type=1&keyIds=' + keyid;
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_other_out__fyj_out_id');
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_other_out_det&key_name=fyj_out_id&location_name=fyj_location_id&control_type=2&keyIds=' + keyid;
        Request.postRequest(params, null);
    },
    showPickApply: function () {
        var self = this;
        var myform = this.form;
        var fyj_out_id = myform.get("fyj_other_out__fyj_out_id");
        var nodeId = 'fyj_product_pick_apply';
        var pageParam = {
            pageType: 'form',
            whereSql: 'fyj_src_id = ?',
            whereValue: fyj_out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPick: function () {
        var self = this;
        var myform = this.form;
        var fyj_out_id = myform.get("fyj_other_out__fyj_out_id");
        var nodeId = 'fyj_product_pick';
        var pageParam = {
            pageType: 'form',
            whereSql: 'fyj_src_id = ?',
            whereValue: fyj_out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    },
    showPickOut: function () {
        var self = this;
        var myform = this.form;
        var fyj_out_id = myform.get("fyj_other_out__fyj_out_id");
        var nodeId = 'fyj_product_pick_out';
        var pageParam = {
            pageType: 'form',
            whereSql: 'fyj_src_id = ?',
            whereValue: fyj_out_id,
            whereType: "string",
            showType: 'grid'
        };
        Jxstar.createNode(nodeId, pageParam);
    }
}

config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    event.on('aftercreate', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
};
