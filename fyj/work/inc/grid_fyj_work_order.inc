config.eventcfg = {
    createPick:function(){
        var self = this;	
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var fyj_work_state = records[0].get('fyj_work_order__fyj_work_state');
        var fyj_in_state = records[0].get('fyj_work_order__fyj_in_state');
        var fyj_pick_state = records[0].get('fyj_work_order__fyj_pick_state');
        if(fyj_work_state == '3'){
            JxHint.alert(jx.project.tip125);//该生产工单已完工，不能执行
            return false;
        }
        if(fyj_in_state == '3'){
            JxHint.alert(jx.project.tip126);//该生产工单已完成入库，不能执行
            return false;
        }
        if(fyj_pick_state == '3'){
            JxHint.alert(jx.project.tip127);//该生产工单已完成领料，不能执行
            return false;
        }
        var endcall = function(data) {
            var where_sql = data.where_sql;
            //有生成采购单,打开采购单页面
            if (where_sql && where_sql != '') {
                var nodeId='fyj_work_pick';
                var pageParam = {
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
		};
        //发送请求
        var params = 'funid=fyj_work_order&eventcode=createPick&keyid='+records[0].get('fyj_work_order__fyj_work_id');
        Request.postRequest(params, endcall);
    },
    createBackQuality: function () {
        var self = this;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;

        var fyj_quality_loss_num = records[0].get('fyj_work_order__fyj_quality_loss_num');
        var fyj_work_id = records[0].get('fyj_work_order__fyj_work_id');
        Ext.MessageBox.prompt(jx.base.hint, jx.project.tip117, function (btn, text) {
            if (btn != 'ok')
                return;
            if (text.length == 0 || isNaN(text) || parseFloat(text) <= 0) {
                JxHint.alert(jx.project.tip118);
                return;
            }
			if(parseFloat(fyj_quality_loss_num)<parseFloat(text)){
				JxHint.alert(jx.project.tip130);
                return;
			}
            //设置请求的参数
            var params = 'funid=fyj_work_order&fyj_work_id=' + fyj_work_id + '&fyj_report_num=' + text + '&pagetype=grid&eventcode=createBackQuality';
            var endcall = function (data) {
                //重新加载数据
                JxHint.alert(jx.req.success);//
            };
            //发送请求
            //alert(params);
            Request.postRequest(params, endcall);
        }, null, null, fyj_quality_loss_num);
    }
 }

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_order_id = record.get('fyj_work_order__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \'3\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_order__fyj_order_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}