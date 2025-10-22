Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'子件货品编码', width:134, sortable:true}, field:{name:'fyj_order_bom_modify__fyj_product_code',type:'string'}},
	{col:{header:'子件货品名称', width:149, sortable:true}, field:{name:'fyj_order_bom_modify__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_order_bom_modify__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_order_bom_modify__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:42, sortable:true}, field:{name:'fyj_order_bom_modify__fyj_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_type_code',type:'string'}},
	{col:{header:'*需求数量', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_order_bom_modify__fyj_need_num',type:'float'}},
	{col:{header:'损耗率%', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_order_bom_modify__fyj_less_rate',type:'float'}},
	{col:{header:'子件bom编码', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_product_bom", "layoutPage":"", "sourceField":"fyj_product_bom.fyj_bom_code;fyj_bom_id", "targetField":"fyj_product_bom_det.fyj_bom_code_c;fyj_bom_id_c", "whereSql":"fyj_product_bom.fyj_product_id = ? and fyj_product_bom.is_invalid = '0'", "whereValue":"[fyj_order_bom_modify__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_order_bom_modify.fyj_bom_code_c"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_order_bom_modify_editgrid');
			}
		})}, field:{name:'fyj_order_bom_modify__fyj_bom_code_c',type:'string'}},
	{col:{header:'备注', width:186, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_order_bom_modify__fyj_memo',type:'string'}},
	{col:{header:'子件bom名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_bom_name_c',type:'string'}},
	{col:{header:'子件bomid', width:100, sortable:true, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_bom_id_c',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_src_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_type_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_modify_id',type:'string'}},
	{col:{header:'子件货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_product_id',type:'string'}},
	{col:{header:'计划id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_order_bom_modify__fyj_plan_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_order_bom_modify'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}