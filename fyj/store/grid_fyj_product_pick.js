Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit_pick = Jxstar.findComboData('audit_pick');
	var Datafyj_finish_state = Jxstar.findComboData('fyj_finish_state');
	var Datafyj_pick_type = Jxstar.findComboData('fyj_pick_type');

	var cols = [
	{col:{header:'状态', width:58, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit_pick
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit_pick[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit_pick.length; i++) {
				if (Dataaudit_pick[i][0] == value)
					return Dataaudit_pick[i][1];
			}
		}}, field:{name:'fyj_product_pick__fyj_auditing',type:'string'}},
	{col:{header:'拣货状态', width:62, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_finish_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_finish_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_finish_state.length; i++) {
				if (Datafyj_finish_state[i][0] == value)
					return Datafyj_finish_state[i][1];
			}
		}}, field:{name:'fyj_product_pick__fyj_pick_state',type:'string'}},
	{col:{header:'分配状态', width:68, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_finish_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_finish_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_finish_state.length; i++) {
				if (Datafyj_finish_state[i][0] == value)
					return Datafyj_finish_state[i][1];
			}
		}}, field:{name:'fyj_product_pick__fyj_assign_state',type:'string'}},
	{col:{header:'拣货单号', width:168, sortable:true}, field:{name:'fyj_product_pick__fyj_pick_code',type:'string'}},
	{col:{header:'申请单号', width:165, sortable:true}, field:{name:'fyj_product_pick__fyj_apply_code',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_house_name',type:'string'}},
	{col:{header:'出库区域', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_area_name',type:'string'}},
	{col:{header:'来源类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_type.length; i++) {
				if (Datafyj_pick_type[i][0] == value)
					return Datafyj_pick_type[i][1];
			}
		}}, field:{name:'fyj_product_pick__fyj_src_type',type:'string'}},
	{col:{header:'来源单号', width:172, sortable:true}, field:{name:'fyj_product_pick__fyj_src_code',type:'string'}},
	{col:{header:'申请人', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_product_pick__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:197, sortable:true}, field:{name:'fyj_product_pick__fyj_memo',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_edit_deptid',type:'string'}},
	{col:{header:'申请人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_edit_userid',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_src_id',type:'string'}},
	{col:{header:'申请id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_apply_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_house_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_pick_id',type:'string'}},
	{col:{header:'区域编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick__fyj_area_code',type:'string'}},
	{col:{header:'区域id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick__fyj_area_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_pick'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}