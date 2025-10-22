config.eventcfg = { 
	assignDet: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_product_pick&eventcode=assignDet';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_product_pick__fyj_pick_id'); 
                var fyj_assign_state = records[i].get('fyj_product_pick__fyj_assign_state');
                if(fyj_assign_state!='1'){
                    JxHint.alert("该单据已分配完成，不能执行");
                    return ;
                }
                var fyj_pick_state = records[i].get('fyj_product_pick__fyj_pick_state');
                if(fyj_pick_state == '2'){
                    JxHint.alert("该单据已拣货完成，不能执行");
                    return ;
                }
                var fyj_auditing = records[i].get('fyj_product_pick__fyj_auditing');
                if(fyj_auditing == '0'){
                    JxHint.alert("该单据已作废，不能执行");
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
       	hdcall();  
    },
    pickStop: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_product_pick&eventcode=pickStop&keyid='+records[0].get('fyj_product_pick__fyj_pick_id');
            var fyj_pick_state = records[0].get('fyj_product_pick__fyj_pick_state');
            if(fyj_pick_state!='1'){
                JxHint.alert("该单据已拣货完成，不能执行");
                return ;
            }
            var fyj_auditing = records[0].get('fyj_product_pick__fyj_auditing');
            if(fyj_auditing == '0'){
                JxHint.alert("该单据已作废，不能执行");
                return ;
            }
            Request.postRequest(params, endcall);
        }
       	Ext.Msg.confirm(jx.base.hint,'确定终止当前拣货单吗', function(btn) {
            if (btn == 'yes') hdcall();
        }); 
    },
    setInvalid: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var fyj_auditing = records[0].get('fyj_product_pick__fyj_auditing');
        if(fyj_auditing == '0'){
            JxHint.alert("该单据已作废，不能执行");
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_product_pick&eventcode=setInvalid&keyid='+records[0].get('fyj_product_pick__fyj_pick_id');
            Request.postRequest(params, endcall);
        }
       	Ext.Msg.confirm(jx.base.hint,'确定作废当前拣货单吗', function(btn) {
            if (btn == 'yes') hdcall();
        }); 
    },
    startSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_pick_det&key_name=fyj_pick_id&location_name=fyj_location_id&control_type=1';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_product_pick__fyj_pick_id');
		}
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_product_pick_det&key_name=fyj_pick_id&location_name=fyj_location_id&control_type=2';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_product_pick__fyj_pick_id');
		}
        Request.postRequest(params, null);
    }
}

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_src_type = record.get('fyj_product_pick__fyj_src_type');
     var fyj_src_id = record.get('fyj_product_pick__fyj_src_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOutPick( \''+fyj_src_id+'\',\''+fyj_src_type+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_apply_id = record.get('fyj_product_pick__fyj_apply_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPickApply( \''+fyj_apply_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_pick__fyj_src_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'fyj_product_pick__fyj_apply_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}
}