config.eventcfg = {
    confirmModifyBom: function () {
        Ext.Msg.confirm(jx.base.hint, '是否确认修改，将重新计算BOM', function (btn) {
            if (btn == 'yes') {
                var fyj_src_id = window.src_id;
                var params = 'funid=fyj_order_bom_modify&pagetype=editgrid&eventcode=confirmModifyBom&fyj_src_id=' + fyj_src_id;
                var endcall = function (data) {
                    var grid = window.grid;
                    grid.getStore().reload();
                    var win = window.win;
                    win.close();
                };
                //发送请求
                Request.postRequest(params, endcall);
            }
        });
    }
}

config.initpage = function(gridNode){ 
    var event = gridNode.event;
	var grid = gridNode.page;
    //表格编辑前事件，删除状态的记录不能修改
    grid.on('beforeedit', function(event) {
        var auditing  = window.auditing;
        if(auditing == '1'||auditing == '3'){
            return false;
        }
    });
    
    event.on('beforeimport', function(ge, records) {
        var auditing  = window.auditing;
		if(auditing == '1'||auditing == '3'){
            JxHint.alert('单据已提交,不能执行');//单据已提交，不能再导入一维码
            return false;
        }
        return true;
    });
    
    event.on('beforesave', function(ge, records) {
        var auditing  = window.auditing;
		if(auditing == '1'||auditing == '3'){
            JxHint.alert('单据已提交,不能执行');//单据已提交，不能再导入一维码
            return false;
        }
        return true;
    });
    
    event.on('beforedelete', function(ge, records) {
        var auditing  = window.auditing;
		if(auditing == '1'||auditing == '3'){
            JxHint.alert('单据已提交,不能执行');//单据已提交，不能再导入一维码
            return false;
        }
        return true;
    });

};